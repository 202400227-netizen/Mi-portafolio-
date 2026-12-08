"""Punto de entrada del backend.

Para correrlo (desde la carpeta backend, con el entorno activado):
    uvicorn app.main:app --reload

La documentación automática queda en http://127.0.0.1:8000/docs

En la nube (Vercel) no se corre a mano: Vercel lee el vercel.json de la raíz,
encuentra este "app" y lo levanta solo en /api.
"""

import os
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import init_db
from app.routes import contact

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Esto corre una vez al arrancar el servidor
    init_db()  # crea la tabla de mensajes si no existe
    yield


app = FastAPI(title="API del portafolio de Karlo", version="0.2.0", lifespan=lifespan)

# CORS: qué páginas pueden llamar a esta API.
# En desarrollo es Vite (puerto 5173); en producción será la URL real del frontend.
allowed_origins = os.getenv("FRONTEND_URL", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in allowed_origins],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

app.include_router(contact.router)


@app.get("/api/health", tags=["estado"])
def health():
    """Sirve para revisar rápido que el servidor está vivo."""
    return {"status": "ok"}
