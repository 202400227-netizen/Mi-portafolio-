"""Conexión a SQLite.

SQLite guarda todo en un solo archivo (portafolio.db), así que no hay que
instalar ningún servidor de base de datos. El archivo se crea solo.

En Vercel solo se puede escribir en la carpeta temporal, y esa se borra
cada cierto tiempo. Por eso allá los mensajes son "de paso": lo que de
verdad te avisa es el correo que manda email_service.py.
"""

import os
import sqlite3
import tempfile
from contextlib import closing
from datetime import datetime, timedelta, timezone
from pathlib import Path

if os.getenv("VERCEL"):  # Vercel pone esta variable sola
    DB_PATH = Path(tempfile.gettempdir()) / "portafolio.db"
else:
    DB_PATH = Path(__file__).resolve().parent.parent / "portafolio.db"

# Cancún usa UTC-5 todo el año (no tiene horario de verano)
CANCUN_TZ = timezone(timedelta(hours=-5))

CREATE_TABLE = """
    CREATE TABLE IF NOT EXISTS messages (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        name       TEXT NOT NULL,
        email      TEXT NOT NULL,
        company    TEXT,
        message    TEXT NOT NULL,
        created_at TEXT NOT NULL
    )
"""


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row  # para leer las filas como diccionarios
    # Si el archivo es nuevo (pasa seguido en la nube), creamos la tabla aquí mismo
    conn.execute(CREATE_TABLE)
    return conn


def init_db() -> None:
    """Crea el archivo y la tabla de mensajes si todavía no existen."""
    with closing(get_connection()):
        pass


def save_message(name: str, email: str, company: str | None, message: str) -> int:
    """Guarda un mensaje y regresa su id."""
    created_at = datetime.now(CANCUN_TZ).strftime("%Y-%m-%d %H:%M")
    with closing(get_connection()) as conn, conn:
        cursor = conn.execute(
            "INSERT INTO messages (name, email, company, message, created_at) VALUES (?, ?, ?, ?, ?)",
            (name, email, company, message, created_at),
        )
        return cursor.lastrowid


def get_messages() -> list[dict]:
    """Regresa todos los mensajes, del más nuevo al más viejo."""
    with closing(get_connection()) as conn:
        rows = conn.execute(
            "SELECT id, name, email, company, message, created_at FROM messages ORDER BY id DESC"
        ).fetchall()
        return [dict(row) for row in rows]
