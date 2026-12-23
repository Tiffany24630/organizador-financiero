# Organizador Financiero

Aplicación para registrar ingresos y gastos en espacios compartidos, analizar el rendimiento mensual, planificar movimientos y recibir recordatorios.

## Arquitectura

- `apps/web`: Next.js + TypeScript + CSS, desplegable en Vercel.
- `apps/api`: Fastify + TypeScript + Prisma, desplegable en Render.
- PostgreSQL administrado por Neon.
- Android/iOS: se recomienda empaquetar `apps/web` con Capacitor para compartir la misma interfaz y API mientras se construye una experiencia móvil nativa.

## Inicio rápido

```bash
npm install
copy apps/api/.env.example apps/api/.env
npm run dev
```

## Ejecución con Docker

Requiere Docker Desktop y Docker Compose:

```bash
docker compose up --build
```

La aplicación quedará disponible en `http://localhost:3000`, el API en `http://localhost:4000` y PostgreSQL en `localhost:5432`. Para detener los servicios:

```bash
docker compose down
```

Para borrar también los datos locales de PostgreSQL, usa `docker compose down -v`.

En producción no se debe usar el servicio `db` del compose: Render debe recibir `DATABASE_URL` apuntando a Neon. El contenedor API ejecuta `prisma db push` al iniciar para que esta primera versión pueda crear el esquema automáticamente; cuando se cree la primera migración versionada se recomienda cambiar el comando a `prisma migrate deploy`.

Variables mínimas del API:

```env
DATABASE_URL="postgresql://...neon.tech/organizador?sslmode=require"
JWT_SECRET="cambia-esta-clave"
WEB_ORIGIN="http://localhost:3000"
```

## Despliegue

1. Crear una base PostgreSQL en Neon y copiar `DATABASE_URL`.
2. En Render crear un Web Service desde `apps/api`, comando de build `npm install && npm run prisma:generate && npm run build`, inicio `npm run start`.
3. Ejecutar `npm run prisma:deploy` en el entorno de Render.
4. En Vercel importar el repositorio, seleccionar `apps/web` como root directory y definir `NEXT_PUBLIC_API_URL` con la URL de Render.

## Alcance implementado

La web incluye dashboard, movimientos persistidos en la sesión, calendario interactivo de planificados/realizados, importación y exportación CSV/XLSX, configuración visual, login, modo claro/oscuro, usuarios y recurrencias. El API incluye autenticación bcrypt/JWT, permisos por espacio, creación de usuarios, planificación, importación real y cambio de contraseña. El esquema Prisma cubre usuarios, espacios compartidos, invitaciones, transacciones, recurrencias, recordatorios, archivos importados y auditoría.

## Móvil

La configuración de Capacitor está en `apps/web/capacitor.config.ts`. Después de instalar `@capacitor/core`, `@capacitor/cli`, `@capacitor/android` y `@capacitor/ios`, se pueden generar los proyectos con `npx cap add android` y `npx cap add ios`. Las notificaciones push requieren configurar FCM/APNs y el proveedor de tareas programadas del backend.

## Pendiente de producción

- Crear y ejecutar la primera migración Prisma contra Neon.
- Conectar el dashboard al API de Render mediante `NEXT_PUBLIC_API_URL` (la UI funciona con datos locales mientras no exista sesión).
- Configurar FCM/APNs para recordatorios push y un worker programado en Render.
- Firmar los binarios Android/iOS y publicarlos en sus tiendas.
