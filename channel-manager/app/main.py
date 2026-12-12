import asyncio
import os
from contextlib import asynccontextmanager
from datetime import date, timedelta

import secrets

from fastapi import Depends, FastAPI, HTTPException, Request, Security
from fastapi.responses import FileResponse
from fastapi.security import APIKeyHeader
from pathlib import Path
from fastapi.concurrency import run_in_threadpool
from sqlalchemy import select
from sqlalchemy.orm import Session

from . import models as m, schemas as s, services as svc
from .db import Base, SessionLocal, engine, get_db

SYNC_INTERVAL = float(os.getenv("CM_SYNC_INTERVAL", "5"))  # sekonda; 0 = i çaktivizuar


def _sync_once():
    with SessionLocal() as db:
        svc.process_jobs(db)


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(engine)

    async def loop():
        while True:
            await asyncio.sleep(SYNC_INTERVAL)
            try:
                await run_in_threadpool(_sync_once)
            except Exception:  # noqa: BLE001
                pass

    task = asyncio.create_task(loop()) if SYNC_INTERVAL > 0 else None
    yield
    if task:
        task.cancel()


API_KEY = os.getenv("CM_API_KEY")  # nëse vendoset, çdo endpoint kërkon header X-API-Key
_key_header = APIKeyHeader(name="X-API-Key", auto_error=False)


def require_key(request: Request, key: str | None = Security(_key_header)):
    if request.url.path == "/":
        return
    if API_KEY and not (key and secrets.compare_digest(key, API_KEY)):
        raise HTTPException(401, "X-API-Key i pavlefshëm")


app = FastAPI(title="Channel Manager", lifespan=lifespan, dependencies=[Depends(require_key)])


def _get(db: Session, model, id_: int):
    obj = db.get(model, id_)
    if not obj:
        raise HTTPException(404, f"{model.__name__} {id_} nuk u gjet")
    return obj


@app.get("/", include_in_schema=False)
def home():
    return FileResponse(Path(__file__).parent / "static" / "index.html")


# ---- Hotelet, dhomat, kanalet ----
@app.post("/properties", response_model=s.PropertyOut)
def create_property(body: s.PropertyIn, db: Session = Depends(get_db)):
    p = m.Property(**body.model_dump())
    db.add(p); db.commit()
    return p


@app.get("/properties", response_model=list[s.PropertyOut])
def list_properties(db: Session = Depends(get_db)):
    return db.scalars(select(m.Property)).all()


@app.post("/properties/{pid}/room-types", response_model=s.RoomTypeOut)
def create_room_type(pid: int, body: s.RoomTypeIn, db: Session = Depends(get_db)):
    _get(db, m.Property, pid)
    rt = m.RoomType(property_id=pid, **body.model_dump())
    db.add(rt); db.commit()
    return rt


@app.get("/properties/{pid}/room-types", response_model=list[s.RoomTypeOut])
def list_room_types(pid: int, db: Session = Depends(get_db)):
    return db.scalars(select(m.RoomType).where(m.RoomType.property_id == pid)).all()


@app.post("/properties/{pid}/channels", response_model=s.ChannelOut)
def create_channel(pid: int, body: s.ChannelIn, db: Session = Depends(get_db)):
    _get(db, m.Property, pid)
    ch = m.Channel(property_id=pid, **body.model_dump())
    db.add(ch); db.commit()
    return ch


@app.get("/properties/{pid}/channels", response_model=list[s.ChannelOut])
def list_channels(pid: int, db: Session = Depends(get_db)):
    return db.scalars(select(m.Channel).where(m.Channel.property_id == pid)).all()


@app.patch("/channels/{cid}", response_model=s.ChannelOut)
def patch_channel(cid: int, body: s.ChannelPatch, db: Session = Depends(get_db)):
    ch = _get(db, m.Channel, cid)
    for k, v in body.model_dump(exclude_unset=True).items():
        setattr(ch, k, v)
    # çmimi/aktivizimi ndryshon -> ridërgo 1 vit para
    for mp in db.scalars(select(m.ChannelRoomMap).where(m.ChannelRoomMap.channel_id == cid)):
        if ch.active:
            today = date.today()
            svc.enqueue_sync(db, mp.room_type_id, today, today + timedelta(days=365))
    db.commit()
    return ch


@app.get("/channels/{cid}/mappings")
def list_mappings(cid: int, db: Session = Depends(get_db)):
    rows = db.scalars(select(m.ChannelRoomMap).where(m.ChannelRoomMap.channel_id == cid))
    return [{"room_type_id": r.room_type_id, "external_room_id": r.external_room_id} for r in rows]


@app.post("/channels/{cid}/mappings")
def map_room(cid: int, body: s.MapIn, db: Session = Depends(get_db)):
    ch, rt = _get(db, m.Channel, cid), _get(db, m.RoomType, body.room_type_id)
    if rt.property_id != ch.property_id:
        raise HTTPException(400, "Dhoma dhe kanali i përkasin hoteleve të ndryshëm")
    mp = db.scalars(select(m.ChannelRoomMap).where(
        m.ChannelRoomMap.channel_id == cid, m.ChannelRoomMap.room_type_id == rt.id)).first()
    if mp:
        mp.external_room_id = body.external_room_id
    else:
        db.add(m.ChannelRoomMap(channel_id=cid, room_type_id=rt.id,
                                external_room_id=body.external_room_id))
    db.commit()
    today = date.today()
    svc.enqueue_sync(db, rt.id, today, today + timedelta(days=365))  # sinkronizim fillestar
    db.commit()
    return {"ok": True}


# ---- Kalendari ----
@app.get("/room-types/{rid}/calendar", response_model=list[s.DayOut])
def get_calendar(rid: int, date_from: date, days: int = 30, db: Session = Depends(get_db)):
    if not 1 <= days <= 366:
        raise HTTPException(400, "days duhet të jetë 1..366")
    rt = _get(db, m.RoomType, rid)
    return svc.get_calendar(db, rt, date_from, date_from + timedelta(days=days))


@app.put("/room-types/{rid}/calendar")
def update_calendar(rid: int, body: s.CalendarUpdate, db: Session = Depends(get_db)):
    rt = _get(db, m.RoomType, rid)
    end = body.date_to + timedelta(days=1)
    if end <= body.date_from or (end - body.date_from).days > 366:
        raise HTTPException(400, "Interval i pavlefshëm (maks. 366 ditë)")
    changes = body.model_dump(exclude_unset=True, exclude={"date_from", "date_to"})
    for d in svc.daterange(body.date_from, end):
        inv = db.scalars(select(m.DailyInventory).where(
            m.DailyInventory.room_type_id == rid, m.DailyInventory.day == d)).first()
        if not inv:
            inv = m.DailyInventory(room_type_id=rid, day=d, closed=False, min_stay=1)
            db.add(inv)
        for k, v in changes.items():
            setattr(inv, k, v)
    svc.enqueue_sync(db, rt.id, body.date_from, end)
    db.commit()
    return {"ok": True}


# ---- Rezervimet ----
@app.post("/reservations", response_model=s.ReservationOut, status_code=201)
def book_direct(body: s.ReservationIn, db: Session = Depends(get_db)):
    rt = _get(db, m.RoomType, body.room_type_id)
    try:
        res, _ = svc.create_reservation(db, rt, body.check_in, body.check_out, body.guest_name)
    except svc.Unavailable as e:
        raise HTTPException(409, str(e))
    except ValueError as e:
        raise HTTPException(400, str(e))
    return res


@app.get("/properties/{pid}/reservations", response_model=list[s.ReservationOut])
def list_reservations(pid: int, db: Session = Depends(get_db)):
    q = (select(m.Reservation).join(m.RoomType).where(m.RoomType.property_id == pid)
         .order_by(m.Reservation.check_in))
    return db.scalars(q).all()


@app.post("/reservations/{rid}/cancel", response_model=s.ReservationOut)
def cancel(rid: int, db: Session = Depends(get_db)):
    return svc.cancel_reservation(db, _get(db, m.Reservation, rid))


@app.post("/channels/{cid}/webhook", response_model=s.ReservationOut)
def channel_webhook(cid: int, body: s.WebhookReservation, db: Session = Depends(get_db)):
    """Pika ku kanali na dërgon rezervime të reja/anulime. Idempotente."""
    ch = _get(db, m.Channel, cid)
    mp = db.scalars(select(m.ChannelRoomMap).where(
        m.ChannelRoomMap.channel_id == cid,
        m.ChannelRoomMap.external_room_id == body.external_room_id)).first()
    if not mp:
        raise HTTPException(422, f"Dhoma '{body.external_room_id}' nuk është e lidhur")
    rt = db.get(m.RoomType, mp.room_type_id)
    try:
        res, _ = svc.create_reservation(
            db, rt, body.check_in, body.check_out, body.guest_name, channel=ch,
            external_ref=body.external_ref, total_price=body.total_price, force=True)
    except ValueError as e:
        raise HTTPException(400, str(e))
    if body.status == "cancelled":
        svc.cancel_reservation(db, res)
    return res


# ---- Sinkronizimi ----
@app.post("/sync/run")
def sync_run(db: Session = Depends(get_db)):
    return svc.process_jobs(db)


@app.get("/sync/jobs", response_model=list[s.SyncJobOut])
def sync_jobs(status: str | None = None, db: Session = Depends(get_db)):
    q = select(m.SyncJob).order_by(m.SyncJob.id.desc()).limit(100)
    if status:
        q = q.where(m.SyncJob.status == status)
    return db.scalars(q).all()


@app.post("/sync/jobs/{jid}/retry")
def sync_retry(jid: int, db: Session = Depends(get_db)):
    job = _get(db, m.SyncJob, jid)
    job.status, job.attempts = "pending", 0
    db.commit()
    return {"ok": True}
