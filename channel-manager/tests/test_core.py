from datetime import date, timedelta

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app import channels, services
from app.db import Base, get_db, make_engine
from app.main import app

D = date.today() + timedelta(days=10)


def d(n):
    return (D + timedelta(days=n)).isoformat()


@pytest.fixture()
def api(monkeypatch):
    eng = make_engine("sqlite://", poolclass=StaticPool)
    Base.metadata.create_all(eng)
    Session = sessionmaker(eng, expire_on_commit=False)

    def override():
        with Session() as db:
            yield db

    app.dependency_overrides[get_db] = override
    channels.PUSH_LOG.clear()
    c = TestClient(app)  # pa lifespan -> pa sinkronizim në sfond
    p = c.post("/properties", json={"name": "H"}).json()["id"]
    r = c.post(f"/properties/{p}/room-types",
               json={"name": "Dbl", "total_units": 2, "base_rate": 100}).json()["id"]
    ch = {}
    for code, mk in (("booking", 10), ("expedia", 0)):
        ch[code] = c.post(f"/properties/{p}/channels",
                          json={"code": code, "name": code, "markup_pct": mk}).json()["id"]
        c.post(f"/channels/{ch[code]}/mappings", json={"room_type_id": r, "external_room_id": f"{code}-1"})
    c.post("/sync/run")
    channels.PUSH_LOG.clear()
    yield c, p, r, ch
    app.dependency_overrides.clear()


def cal(c, r):
    return c.get(f"/room-types/{r}/calendar", params={"date_from": d(0), "days": 3}).json()


def test_direct_booking_and_no_overbooking(api):
    c, p, r, _ = api
    body = {"room_type_id": r, "guest_name": "A", "check_in": d(0), "check_out": d(2)}
    assert c.post("/reservations", json=body).status_code == 201
    assert c.post("/reservations", json=body).status_code == 201
    assert c.post("/reservations", json=body).status_code == 409  # 2 njësi të zëna
    assert [x["available"] for x in cal(c, r)] == [0, 0, 2]


def test_cancel_restores_and_syncs(api):
    c, p, r, _ = api
    res = c.post("/reservations", json={"room_type_id": r, "guest_name": "A",
                                        "check_in": d(0), "check_out": d(1)}).json()
    c.post(f"/reservations/{res['id']}/cancel")
    assert cal(c, r)[0]["available"] == 2
    assert c.post("/sync/run").json()["done"] == 2


def test_ota_booking_updates_other_channels_with_markup(api):
    c, p, r, ch = api
    wh = {"external_ref": "BK1", "external_room_id": "booking-1", "guest_name": "X",
          "check_in": d(0), "check_out": d(1)}
    assert c.post(f"/channels/{ch['booking']}/webhook", json=wh).status_code == 200
    c.post(f"/channels/{ch['booking']}/webhook", json=wh)  # idempotent
    assert len(c.get(f"/properties/{p}/reservations").json()) == 1
    c.post("/sync/run")
    pushes = {x["channel"]: x["items"][0] for x in channels.PUSH_LOG}
    assert pushes["expedia"]["available"] == 1 and pushes["expedia"]["rate"] == 100
    assert pushes["booking"]["rate"] == 110  # markup 10%


def test_ota_overbooking_is_accepted_but_flagged(api):
    c, p, r, ch = api
    for i in range(3):
        res = c.post(f"/channels/{ch['expedia']}/webhook", json={
            "external_ref": f"E{i}", "external_room_id": "expedia-1", "guest_name": "G",
            "check_in": d(0), "check_out": d(1)}).json()
    assert res["overbooked"] is True
    assert cal(c, r)[0]["available"] == 0


def test_stop_sell_and_min_stay(api):
    c, p, r, _ = api
    c.put(f"/room-types/{r}/calendar", json={"date_from": d(1), "date_to": d(1), "closed": True})
    assert c.post("/reservations", json={"room_type_id": r, "guest_name": "A",
                                         "check_in": d(0), "check_out": d(2)}).status_code == 409
    c.put(f"/room-types/{r}/calendar", json={"date_from": d(5), "date_to": d(5), "min_stay": 3})
    assert c.post("/reservations", json={"room_type_id": r, "guest_name": "A",
                                         "check_in": d(5), "check_out": d(6)}).status_code == 409


def test_failed_push_retries_then_fails(api):
    c, p, r, ch = api
    c.patch(f"/channels/{ch['booking']}", json={"simulate_failure": True})
    c.post("/sync/run")  # ridërgimi i plotë nga patch: booking dështon
    for _ in range(services.MAX_ATTEMPTS):
        c.post("/sync/run")
    failed = c.get("/sync/jobs", params={"status": "failed"}).json()
    assert len(failed) == 1 and "timeout" in failed[0]["last_error"]
    c.patch(f"/channels/{ch['booking']}", json={"simulate_failure": False})
    c.post(f"/sync/jobs/{failed[0]['id']}/retry")
    assert c.post("/sync/run").json()["done"] >= 1
