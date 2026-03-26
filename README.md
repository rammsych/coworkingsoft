# Coworking Admin V1

Aplicación base para administrar salas de reuniones de un coworking.

## Incluye en esta versión

- Login de administrador con NextAuth Credentials.
- Dashboard con métricas rápidas.
- CRUD de salas.
- Activar / inhabilitar salas.
- CRUD de clientes.
- Crear arriendos de salas.
- Validación para evitar reservas solapadas.
- Envío opcional de correo SMTP al crear una reserva.
- Base preparada para futuro rol `USER`.

## Stack

- Next.js 14 + React + Tailwind CSS
- NextAuth
- Prisma
- PostgreSQL (Supabase)
- Vercel
- SMTP con Nodemailer

## Modelos principales

- `User`: administradores y futuros usuarios.
- `Room`: salas del coworking.
- `Customer`: clientes que arriendan salas.
- `Booking`: arriendos o reservas.

## Variables de entorno

Copia `.env.example` a `.env` y completa los valores reales.

## Puesta en marcha local

```bash
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```

## Credenciales iniciales

Se crean con el script de seed usando:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

## Despliegue recomendado

### 1. Supabase

- Crea un proyecto PostgreSQL.
- Copia `DATABASE_URL` y `DIRECT_URL`.
- Agrégalas en Vercel y en `.env` local.

### 2. Vercel

- Importa el repositorio.
- Configura las variables de entorno.
- Ejecuta migraciones antes del primer uso:

```bash
npx prisma migrate deploy
npm run seed
```

### 3. SMTP

Configura:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`

Si no configuras SMTP, la app sigue funcionando, solo que no enviará correo de confirmación.

## Flujo funcional

1. El administrador inicia sesión.
2. Registra salas con capacidad, tarifa, amenities y estado.
3. Registra clientes con datos básicos.
4. Crea arriendos seleccionando sala, cliente, inicio y fin.
5. La app valida conflictos de horario.
6. Si SMTP está activo, se envía correo al cliente.

## Roadmap sugerido para V2

- Rol usuario final para auto-reserva.
- Calendario visual por sala.
- Bloques horarios recurrentes.
- Pago online.
- Solicitudes de arriendo con aprobación.
- Reportes e historial.
