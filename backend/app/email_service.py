"""Manda un correo cuando llega un mensaje del formulario de contacto.

Usa Gmail por SMTP con una "contraseña de aplicación" (NO tu contraseña normal).
Los datos van en backend/.env:
    SMTP_USER=tu_correo@gmail.com
    SMTP_PASSWORD=la contraseña de aplicación de 16 letras
    CONTACT_TO=el correo donde quieres recibir los avisos (si no lo pones, usa SMTP_USER)

Para probar que funciona (desde la carpeta backend, con el entorno activado):
    python -m app.email_service
"""

import logging
import os
import smtplib
from email.message import EmailMessage

from dotenv import load_dotenv

# Así los avisos salen en la misma terminal donde corre uvicorn
logger = logging.getLogger("uvicorn.error")

SMTP_HOST = "smtp.gmail.com"
SMTP_PORT = 465  # conexión segura (SSL)


def _one_line(text: str) -> str:
    """Quita los saltos de línea: en el asunto de un correo no se permiten."""
    return " ".join(text.split())


def send_contact_email(name: str, email: str, company: str | None, message: str) -> None:
    # Lee el .env cada vez, así no hay que reiniciar el servidor si cambias la contraseña
    load_dotenv(override=True)

    user = os.getenv("SMTP_USER", "").strip()
    password = os.getenv("SMTP_PASSWORD", "").replace(" ", "")  # Google la muestra con espacios
    to = os.getenv("CONTACT_TO", "").strip() or user

    if not user or not password:
        raise RuntimeError("faltan SMTP_USER o SMTP_PASSWORD (en backend/.env o en las variables de Vercel)")

    msg = EmailMessage()
    msg["Subject"] = f"Nuevo mensaje del portafolio: {_one_line(name)}"
    msg["From"] = f"Portafolio <{user}>"
    msg["To"] = to
    msg["Reply-To"] = email  # al darle "Responder" le contestas directo a la persona
    msg.set_content(
        f"Nombre:  {name}\n"
        f"Correo:  {email}\n"
        f"Empresa: {company or '(no la puso)'}\n"
        f"\n{message}\n"
    )

    with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=20) as smtp:
        smtp.login(user, password)
        smtp.send_message(msg)


def notify_new_message(name: str, email: str, company: str | None, message: str) -> None:
    """Versión "tranquila": si el correo falla, solo lo anota en el log y sigue.

    El mensaje ya quedó guardado en SQLite antes de esto, así que no se pierde.
    """
    try:
        send_contact_email(name, email, company, message)
        logger.info("Correo de aviso enviado (mensaje de %s)", name)
    except Exception as error:
        logger.warning("No se pudo mandar el correo de aviso: %s", error)


if __name__ == "__main__":
    load_dotenv()
    send_contact_email(
        name="Prueba del portafolio",
        email=os.getenv("SMTP_USER") or "prueba@ejemplo.com",
        company=None,
        message="Si te llegó este correo, el aviso del formulario ya funciona.",
    )
    print("Correo de prueba enviado. Revisa tu bandeja de entrada (y la carpeta de spam).")
