# StyleOwn

Diario de guardarropa personal — registra cada outfit, demuestra que nunca es la misma camisa.

Stack: Next.js 15 · TypeScript · Tailwind · Neon Postgres · Vercel Blob.

## Setup

### 1. Instalar deps
```bash
npm install
```

### 2. Variables de entorno
Copia `.env.example` a `.env.local` y rellena:
```
DATABASE_URL=postgresql://... (Neon)
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_... (Vercel Blob)
```

### 3. Crear tablas
Ejecuta `lib/schema.sql` en el SQL editor de Neon.

### 4. Correr
```bash
npm run dev
```

## Deploy en Vercel

1. Push a GitHub.
2. Vercel → New Project → importa el repo.
3. Storage → Create Database → Neon Postgres → conecta al proyecto (inyecta `DATABASE_URL`).
4. Storage → Create → Blob → conecta al proyecto (inyecta `BLOB_READ_WRITE_TOKEN`).
5. En Neon SQL editor: pega `lib/schema.sql`.
6. Redeploy.

## Features

- **Closet** — sube prendas con foto, tipo, color, marca, estilo.
- **Hoy** — selecciona prendas del día y guarda con fecha. Alerta si una pieza se usó hace <5 días.
- **Historial** — todas tus combinaciones documentadas tipo revista.
- **Sugerir** — piezas olvidadas o descansadas, listas para volver.
