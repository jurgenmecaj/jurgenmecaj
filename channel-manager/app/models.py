from __future__ import annotations

from datetime import date, datetime
from decimal import Decimal

from sqlalchemy import (Boolean, Date, DateTime, ForeignKey, Integer, Numeric,
                        String, Text, UniqueConstraint, func)
from sqlalchemy.orm import Mapped, mapped_column

from .db import Base


class Property(Base):
    """Një hotel."""
    __tablename__ = "properties"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(200))
    currency: Mapped[str] = mapped_column(String(3), default="EUR")


class RoomType(Base):
    """Lloj dhome (p.sh. 'Double Deluxe') me N njësi fizike."""
    __tablename__ = "room_types"
    id: Mapped[int] = mapped_column(primary_key=True)
    property_id: Mapped[int] = mapped_column(ForeignKey("properties.id"))
    name: Mapped[str] = mapped_column(String(200))
    total_units: Mapped[int] = mapped_column(Integer)
    base_rate: Mapped[Decimal] = mapped_column(Numeric(10, 2))


class Channel(Base):
    """Kanal shitjeje: booking, expedia, airbnb, ..."""
    __tablename__ = "channels"
    id: Mapped[int] = mapped_column(primary_key=True)
    property_id: Mapped[int] = mapped_column(ForeignKey("properties.id"))
    code: Mapped[str] = mapped_column(String(50))
    name: Mapped[str] = mapped_column(String(200))
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    markup_pct: Mapped[Decimal] = mapped_column(Numeric(6, 2), default=0)
    simulate_failure: Mapped[bool] = mapped_column(Boolean, default=False)


class ChannelRoomMap(Base):
    """Lidh llojin e dhomës me ID-në e dhomës te kanali."""
    __tablename__ = "channel_room_maps"
    __table_args__ = (UniqueConstraint("channel_id", "room_type_id"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    channel_id: Mapped[int] = mapped_column(ForeignKey("channels.id"))
    room_type_id: Mapped[int] = mapped_column(ForeignKey("room_types.id"))
    external_room_id: Mapped[str] = mapped_column(String(100))


class DailyInventory(Base):
    """Mbishkrime ditore: çmim, stop-sell, min. netë."""
    __tablename__ = "daily_inventory"
    __table_args__ = (UniqueConstraint("room_type_id", "day"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    room_type_id: Mapped[int] = mapped_column(ForeignKey("room_types.id"))
    day: Mapped[date] = mapped_column(Date)
    rate: Mapped[Decimal | None] = mapped_column(Numeric(10, 2), nullable=True)
    closed: Mapped[bool] = mapped_column(Boolean, default=False)
    min_stay: Mapped[int] = mapped_column(Integer, default=1)


class Reservation(Base):
    __tablename__ = "reservations"
    __table_args__ = (UniqueConstraint("channel_id", "external_ref"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    room_type_id: Mapped[int] = mapped_column(ForeignKey("room_types.id"))
    channel_id: Mapped[int | None] = mapped_column(ForeignKey("channels.id"), nullable=True)  # None = direkt
    external_ref: Mapped[str | None] = mapped_column(String(100), nullable=True)
    guest_name: Mapped[str] = mapped_column(String(200))
    check_in: Mapped[date] = mapped_column(Date)
    check_out: Mapped[date] = mapped_column(Date)  # ekskluziv
    status: Mapped[str] = mapped_column(String(20), default="confirmed")  # confirmed|cancelled
    total_price: Mapped[Decimal] = mapped_column(Numeric(10, 2), default=0)
    overbooked: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())


class SyncJob(Base):
    """Radha (outbox) e përditësimeve drejt kanaleve."""
    __tablename__ = "sync_jobs"
    id: Mapped[int] = mapped_column(primary_key=True)
    map_id: Mapped[int] = mapped_column(ForeignKey("channel_room_maps.id"))
    date_from: Mapped[date] = mapped_column(Date)
    date_to: Mapped[date] = mapped_column(Date)  # ekskluziv
    status: Mapped[str] = mapped_column(String(20), default="pending")  # pending|done|failed
    attempts: Mapped[int] = mapped_column(Integer, default=0)
    last_error: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    done_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
