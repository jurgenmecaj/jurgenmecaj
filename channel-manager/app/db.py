import os

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

DATABASE_URL = os.getenv("CM_DATABASE_URL", "sqlite:///./channel_manager.db")
# Neon/Render japin "postgres://" ose "postgresql://"; SQLAlchemy+psycopg3 kërkon prefiksin e mëposhtëm
for _old in ("postgres://", "postgresql://"):
    if DATABASE_URL.startswith(_old):
        DATABASE_URL = "postgresql+psycopg://" + DATABASE_URL[len(_old):]


class Base(DeclarativeBase):
    pass


def make_engine(url: str | None = None, **kw):
    url = url or DATABASE_URL
    if url.startswith("sqlite"):
        kw.setdefault("connect_args", {"check_same_thread": False})
    kw.setdefault("pool_pre_ping", True)
    return create_engine(url, **kw)


engine = make_engine()
SessionLocal = sessionmaker(engine, expire_on_commit=False)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
