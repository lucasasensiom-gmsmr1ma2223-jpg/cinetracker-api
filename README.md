# CineTracker API (MERN - Backend)

API REST sencilla (Node + Express + MongoDB Atlas) con **JWT login** y **3 modelos** (User, List, ListItem).

## Arranque
1. Copia `.env.example` a `.env` y rellena `MONGO_URI` y `JWT_SECRET`.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Ejecuta en modo desarrollo:
   ```bash
   npm run dev
   ```

## Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/lists` (Bearer token)
- `POST /api/lists` (Bearer token)
- `GET /api/lists/:id` (Bearer token)
- `POST /api/lists/:id/items` (Bearer token)
- `DELETE /api/lists/:id/items/:itemId` (Bearer token)
