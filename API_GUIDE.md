# ERP REST API

## Install

This project now uses npm as the package manager (matching the original project configuration):

```bash
npm install
npx prisma generate
```

Copy `.env.example` to `.env`, then put your own PostgreSQL credentials in `.env` (do not commit `.env`):

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE?schema=public"
```

## Run

```bash
npm run start:dev
```

Swagger UI: http://localhost:3000/api/docs

## Resources

Each resource has its own NestJS module, controller, service, and create DTO:

- `/centers`
- `/branches`
- `/rooms`
- `/courses`
- `/teachers`
- `/students`
- `/groups`
- `/teachers-group`
- `/students-group`

Each resource supports:
- `POST /resource` — create
- `GET /resource` — list all
- `GET /resource/:id` — retrieve one
- `DELETE /resource/:id` — delete

IDs are parsed as integers. Request bodies are validated; unknown properties are rejected.
Password fields are never returned by the Centers, Teachers, or Students endpoints.

## Notes

- `POST` DTOs use the fields and required/optional values from `prisma/schema.prisma`.
- Foreign-key and unique-constraint errors are translated into HTTP errors.
- `DELETE` is a hard delete. PostgreSQL may reject deletion when related records still reference the record; the API responds with a conflict-style error instead of silently deleting dependent data.
- The `StudentsGroup.student_id` field in the current Prisma schema is a scalar without a Prisma relation to `Students`. This implementation preserves the supplied schema rather than silently changing the database design.

The Prisma config is named `prisma.config.ts`, which is the standard auto-discovered config filename for Prisma 7. The Prisma Client import in `PrismaService` points to `src/generated/prisma/client.js`, matching the generator output path.
