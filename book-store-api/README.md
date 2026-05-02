# LuminaBooks API

This is the backend API for the LuminaBooks application, built with Go, Fiber, and GORM.

## Setup

1. Copy `.env.example` to `.env` and fill in your variables (or just use the provided `.env`).
2. Ensure you have MySQL and Redis running. You can use the `db.yml` at the project root:
   ```bash
   docker compose -f ../db.yml up -d
   ```
3. Run migrations and seed data manually using `mysql` client or your preferred DB tool against the `database/schema.sql` and `database/seed.sql` files.
4. Run the application:
   ```bash
   go run cmd/api/main.go
   ```

## Docker

To build the docker image:
```bash
docker build -t lumina-api .
docker run -p 8080:8080 --env-file .env lumina-api
```
