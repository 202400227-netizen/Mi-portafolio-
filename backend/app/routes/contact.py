"""Rutas del formulario de contacto.

POST /api/contact  → guarda un mensaje y te avisa por correo (lo usa el formulario de la página)
GET  /api/contact  → lista los mensajes (solo tú, con la clave ADMIN_KEY del .env)
"""

import os
import secrets

from fastapi import APIRouter, Header, HTTPException

from app.database import get_messages, save_message
from app.email_service import notify_new_message
from app.models.schemas import ContactIn, ContactMessage, ContactSaved

router = APIRouter(prefix="/api/contact", tags=["contacto"])


@router.post("", status_code=201, response_model=ContactSaved)
def create_message(data: ContactIn):
    """Recibe el formulario. Pydantic ya revisó los datos antes de llegar aquí."""

    # Si el campo trampa viene lleno es un bot: le decimos que sí pero no guardamos nada
    if data.website:
        return ContactSaved()

    company = data.company or None  # si viene vacío se guarda como NULL
    save_message(name=data.name, email=data.email, company=company, message=data.message)

    # El correo se manda ANTES de responder (tarda un par de segundos).
    # En la nube el servidor se "duerme" en cuanto responde, así que si lo
    # dejáramos para después, a veces no alcanzaría a salir.
    notify_new_message(data.name, data.email, company, data.message)
    return ContactSaved()


@router.get("", response_model=list[ContactMessage])
def list_messages(x_admin_key: str | None = Header(default=None)):
    """Lista los mensajes. Hay que mandar el encabezado X-Admin-Key con tu clave."""
    admin_key = os.getenv("ADMIN_KEY")

    # compare_digest compara sin dar pistas por el tiempo que tarda
    if not admin_key or not x_admin_key or not secrets.compare_digest(x_admin_key, admin_key):
        raise HTTPException(status_code=401, detail="Clave de administrador incorrecta")

    return get_messages()
