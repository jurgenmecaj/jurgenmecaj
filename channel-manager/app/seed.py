"""python -m app.seed  -> hotel demo me 3 kanale."""
from .db import Base, SessionLocal, engine
from . import models as m, services as svc
from datetime import date, timedelta

Base.metadata.create_all(engine)
with SessionLocal() as db:
    p = m.Property(name="Hotel Adriatiku", currency="EUR"); db.add(p); db.flush()
    rooms = [m.RoomType(property_id=p.id, name="Double Standard", total_units=10, base_rate=80),
             m.RoomType(property_id=p.id, name="Suite Deluxe", total_units=3, base_rate=180)]
    db.add_all(rooms)
    chans = [m.Channel(property_id=p.id, code="booking", name="Booking.com", markup_pct=15),
             m.Channel(property_id=p.id, code="expedia", name="Expedia", markup_pct=18),
             m.Channel(property_id=p.id, code="airbnb", name="Airbnb", markup_pct=3)]
    db.add_all(chans); db.flush()
    for c in chans:
        for r in rooms:
            db.add(m.ChannelRoomMap(channel_id=c.id, room_type_id=r.id,
                                    external_room_id=f"{c.code}-{r.id}"))
    db.commit()
    for r in rooms:
        svc.enqueue_sync(db, r.id, date.today(), date.today() + timedelta(days=365))
    db.commit()
print("Seed OK")
