"""Modelos de datos (Pydantic).

FastAPI los usa para validar lo que entra y lo que sale de la API.
Si algo no cumple las reglas, responde solo con un error 422 y no llega a nuestro código.
"""

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ContactIn(BaseModel):
    """Lo que manda el formulario de contacto."""

    # Quita los espacios al inicio y al final antes de validar
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    company: str | None = Field(default=None, max_length=100)
    message: str = Field(min_length=10, max_length=2000)

    # Campo trampa para bots: es invisible para las personas,
    # así que si viene lleno, quien lo mandó es un bot.
    website: str | None = Field(default=None, max_length=200)


class ContactSaved(BaseModel):
    ok: bool = True


class ContactMessage(BaseModel):
    """Un mensaje ya guardado (lo que ves al leer tus mensajes)."""

    id: int
    name: str
    email: str
    company: str | None
    message: str
    created_at: str
