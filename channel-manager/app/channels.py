"""Adaptera të kanaleve. Për një integrim real (Booking.com, Expedia, Airbnb)
trashëgo BaseChannel, implemento push_availability me API-n e tyre dhe regjistroje
te ADAPTERS sipas `channel.code`."""
from abc import ABC, abstractmethod


class ChannelError(Exception):
    pass


class BaseChannel(ABC):
    def __init__(self, channel):
        self.channel = channel

    @abstractmethod
    def push_availability(self, external_room_id: str, items: list[dict]) -> None:
        """items: [{date, available, rate, closed, min_stay}, ...]"""


PUSH_LOG: list[dict] = []  # vetëm për demo/teste


class MockChannel(BaseChannel):
    def push_availability(self, external_room_id, items):
        if self.channel.simulate_failure:
            raise ChannelError(f"{self.channel.code}: timeout i simuluar")
        PUSH_LOG.append({"channel": self.channel.code, "room": external_room_id, "items": items})
        del PUSH_LOG[:-500]


# p.sh. ADAPTERS["booking"] = BookingComAdapter
ADAPTERS: dict[str, type[BaseChannel]] = {}


def get_adapter(channel) -> BaseChannel:
    return ADAPTERS.get(channel.code, MockChannel)(channel)
