import threading
from dataclasses import dataclass
from datetime import date, datetime, timedelta
from decimal import Decimal

from sqlalchemy import select
from sqlalchemy.orm import Session

from . import models as m
from .channels import get_adapter

MAX_ATTEMPTS = 5
_booking_lock = threading.Lock()  # në Postgres: SELECT ... FOR UPDATE mbi room_type


class Unavailable(Exception):
    pass


@dataclass
class Day:
    day: date
    total: int
    booked: int
    available: int
    rate: Decimal
    closed: bool
    min_stay: int


def daterange(start: date, end: date):
    for n in range((end - start).days):
        yield start + timedelta(n)


def get_calendar(db: Session, rt: m.RoomType, start: date, end: date) -> list[Day]:
    """Disponueshmëria ditore në [start, end)."""
    booked: dict[date, int] = {}
    q = select(m.Reservation).where(
        m.Reservation.room_type_id == rt.id, m.Reservation.status == "confirmed",
        m.Reservation.check_in < end, m.Reservation.check_out > start)
    for r in db.scalars(q):
        for d in daterange(max(r.check_in, start), min(r.check_out, end)):
            booked[d] = booked.get(d, 0) + 1
    over = {i.day: i for i in db.scalars(select(m.DailyInventory).where(
        m.DailyInventory.room_type_id == rt.id, m.DailyInventory.day >= start,
        m.DailyInventory.day < end))}
    out = []
    for d in daterange(start, end):
        o, b = over.get(d), booked.get(d, 0)
        closed = bool(o and o.closed)
        out.append(Day(d, rt.total_units, b, 0 if closed else max(rt.total_units - b, 0),
                       o.rate if o and o.rate is not None else rt.base_rate,
                       closed, o.min_stay if o else 1))
    return out


def enqueue_sync(db: Session, room_type_id: int, start: date, end: date) -> None:
    """Krijon/zgjeron punë sinkronizimi për çdo kanal aktiv të lidhur me dhomën."""
    maps = db.scalars(select(m.ChannelRoomMap).join(m.Channel).where(
        m.ChannelRoomMap.room_type_id == room_type_id, m.Channel.active))
    for mp in maps:
        job = db.scalars(select(m.SyncJob).where(
            m.SyncJob.map_id == mp.id, m.SyncJob.status == "pending")).first()
        if job:
            job.date_from, job.date_to = min(job.date_from, start), max(job.date_to, end)
        else:
            db.add(m.SyncJob(map_id=mp.id, date_from=start, date_to=end))


def create_reservation(db: Session, rt: m.RoomType, check_in: date, check_out: date,
                       guest_name: str, channel: m.Channel | None = None,
                       external_ref: str | None = None, total_price: Decimal | None = None,
                       force: bool = False) -> tuple[m.Reservation, bool]:
    """Rezervim të ri. force=True për OTA (rezervimi është konfirmuar tashmë te kanali):
    pranohet gjithmonë, por shënohet `overbooked` nëse nuk kishte vend.
    Kthen (rezervimi, u_krijua). Idempotent sipas (channel, external_ref)."""
    if check_out <= check_in:
        raise ValueError("check_out duhet të jetë pas check_in")
    with _booking_lock:
        if channel and external_ref:
            ex = db.scalars(select(m.Reservation).where(
                m.Reservation.channel_id == channel.id,
                m.Reservation.external_ref == external_ref)).first()
            if ex:
                return ex, False
        cal = get_calendar(db, rt, check_in, check_out)
        full = [c.day for c in cal if c.available < 1]
        if not force:
            if full:
                raise Unavailable(f"Nuk ka disponueshmëri më {full[0]}")
            if cal[0].min_stay > len(cal):
                raise Unavailable(f"Min. qëndrimi është {cal[0].min_stay} netë")
        price = total_price if total_price is not None else sum((c.rate for c in cal), Decimal(0))
        res = m.Reservation(room_type_id=rt.id, channel_id=channel.id if channel else None,
                            external_ref=external_ref, guest_name=guest_name,
                            check_in=check_in, check_out=check_out,
                            total_price=price, overbooked=bool(full))
        db.add(res)
        enqueue_sync(db, rt.id, check_in, check_out)
        db.commit()
        return res, True


def cancel_reservation(db: Session, res: m.Reservation) -> m.Reservation:
    with _booking_lock:
        if res.status != "cancelled":
            res.status = "cancelled"
            enqueue_sync(db, res.room_type_id, res.check_in, res.check_out)
            db.commit()
    return res


def process_jobs(db: Session, limit: int = 100) -> dict:
    """Dërgon te kanalet gjendjen AKTUALE (jo atë të momentit të krijimit të punës)."""
    stats = {"done": 0, "failed": 0, "retry": 0}
    jobs = db.scalars(select(m.SyncJob).where(m.SyncJob.status == "pending")
                      .order_by(m.SyncJob.id).limit(limit)).all()
    for job in jobs:
        mp = db.get(m.ChannelRoomMap, job.map_id)
        ch, rt = db.get(m.Channel, mp.channel_id), db.get(m.RoomType, mp.room_type_id)
        factor = 1 + Decimal(ch.markup_pct) / 100
        try:
            items = [{"date": c.day.isoformat(), "available": c.available,
                      "rate": float(round(c.rate * factor, 2)), "closed": c.closed,
                      "min_stay": c.min_stay}
                     for c in get_calendar(db, rt, job.date_from, job.date_to)]
            get_adapter(ch).push_availability(mp.external_room_id, items)
            job.status, job.done_at, job.last_error = "done", datetime.utcnow(), None
            stats["done"] += 1
        except Exception as e:  # noqa: BLE001
            job.attempts += 1
            job.last_error = str(e)
            job.status = "failed" if job.attempts >= MAX_ATTEMPTS else "pending"
            stats["failed" if job.status == "failed" else "retry"] += 1
        db.commit()
    return stats
