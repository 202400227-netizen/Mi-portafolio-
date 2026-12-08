# Portafolio · Karlo Chab Ruiz

Mi portafolio personal como desarrollador web full stack.

- **Frontend:** React + Vite (CSS propio, sin librerías de estilos)
- **Backend:** Python + FastAPI
- **Base de datos:** SQLite

## Estructura

```
frontend/   → la página (React)
backend/    → la API (Python / FastAPI)
```

## Cómo correrlo en local

Necesitas Node.js 18+ y Python 3.12.

### Backend

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

La API queda en http://127.0.0.1:8000 y la documentación en http://127.0.0.1:8000/docs

### Frontend

En otra terminal:

```powershell
cd frontend
npm install
npm run dev
```

La página queda en http://localhost:5173

## Rutas de la API

| Método | Ruta            | Qué hace                                              |
|--------|-----------------|-------------------------------------------------------|
| GET    | `/api/health`   | Revisa que el servidor esté vivo                      |
| POST   | `/api/contact`  | Guarda un mensaje del formulario de contacto (SQLite) |
| GET    | `/api/contact`  | Lista los mensajes (pide el encabezado `X-Admin-Key`) |

## Aviso por correo

Cada mensaje nuevo también llega por correo (Gmail). Para activarlo:

1. Activa la verificación en dos pasos de tu cuenta de Google.
2. Crea una contraseña de aplicación en https://myaccount.google.com/apppasswords
3. Pégala en `backend/.env` en `SMTP_PASSWORD=`
4. Prueba con `python -m app.email_service` (desde `backend`, con el entorno activado)

Si el correo falla, el mensaje igual queda guardado en SQLite.

## Leer los mensajes del formulario

Los mensajes se guardan en `backend/portafolio.db`. Para verlos:

1. Prende el backend y abre http://127.0.0.1:8000/docs
2. Abre `GET /api/contact` → **Try it out**
3. En `x-admin-key` pega el valor de `ADMIN_KEY` de tu archivo `backend/.env`
4. Dale **Execute**

## En la nube (Vercel)

La página y la API viven juntas en un solo proyecto de Vercel. El archivo
`vercel.json` de la raíz le dice a Vercel qué hacer:

- `frontend/` se construye con Vite y se sirve en `/`
- `backend/` corre con FastAPI y atiende todo lo que empieza con `/api`

Cada vez que subo cambios a GitHub (`git push`), Vercel vuelve a publicar la página solo.

Variables que hay que poner en Vercel (**Settings → Environment Variables**),
las mismas de `backend/.env`:

| Variable        | Para qué                                     |
|-----------------|----------------------------------------------|
| `SMTP_USER`     | El Gmail que manda el aviso                  |
| `SMTP_PASSWORD` | La contraseña de aplicación de Google        |
| `CONTACT_TO`    | El correo donde llegan los avisos            |
| `ADMIN_KEY`     | La clave para ver los mensajes en `/api/contact` |

En Vercel los mensajes guardados en SQLite son temporales (se borran cada cierto
tiempo), así que el aviso que cuenta es el **correo**.
