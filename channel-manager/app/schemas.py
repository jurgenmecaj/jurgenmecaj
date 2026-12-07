from datetime import date
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


class ORM(BaseModel):
    model_config = ConfigDict(from_attributes=True)


class PropertyIn(BaseModel):
    name: str
    currency: str = "EUR"


class PropertyOut(ORM, PropertyIn):
    id: int


class RoomTypeIn(BaseModel):
    name: str
    total_units: int = Field(gt=0)
    base_rate: Decimal = Field(ge=0)


class RoomTypeOut(ORM, RoomTypeIn):
    id: int
    property_id: int
    base_rate: float


class ChannelIn(BaseModel):
    code: str
    name: str
    markup_pct: Decimal = 0
    simulate_failure: bool = False


class ChannelOut(ORM):
    id: int
    property_id: int
    code: str
    name: str
    active: bool
    markup_pct: float
    simulate_failure: bool


class ChannelPatch(BaseModel):
    active: bool | None = None
    markup_pct: Decimal | None = None
    simulate_failure: bool | None = None


class MapIn(BaseModel):
    room_type_id: int
    external_room_id: str


class CalendarUpdate(BaseModel):
    date_from: date
    date_to: date  # përfshirë
    rate: Decimal | None = Field(default=None, ge=0)
    closed: bool | None = None
    min_stay: int | None = Field(default=None, ge=1)


class DayOut(ORM):
    day: date
    total: int
    booked: int
    available: int
    rate: float
    closed: bool
    min_stay: int


class ReservationIn(BaseModel):
    room_type_id: int
    guest_name: str
    check_in: date
    check_out: date


class WebhookReservation(BaseModel):
    external_ref: str
    external_room_id: str
    guest_name: str
    check_in: date
    check_out: date
    total_price: Decimal | None = None
    status: str = "confirmed"  # confirmed|cancelled


class ReservationOut(ORM):
    id: int
    room_type_id: int
    channel_id: int | None
    external_ref: str | None
    guest_name: str
    check_in: date
    check_out: date
    status: str
    total_price: float
    overbooked: bool


class SyncJobOut(ORM):
    id: int
    map_id: int
    date_from: date
    date_to: date
    status: str
    attempts: int
    last_error: str | None
