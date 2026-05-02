# LuminaBooks Implementation Walkthrough

The development of the LuminaBooks application has been successfully completed according to the implementation plan. Both the Go backend API and the Next.js web application are ready.

## Changes Made

### Database
- Created a custom `db.yml` to spin up MySQL and Redis locally.
- Created `book-store-api/database/schema.sql` for table generation.
- Created `book-store-api/database/seed.sql` with sample books.

### Backend API (`/book-store-api`)
- Initialized a Go module with Fiber, GORM, and go-redis.
- Implemented `Book` and `Order` models.
- Built a REST API with endpoints:
  - `GET /api/books` (includes caching and search).
  - `GET /api/books/:id` (includes caching).
  - `POST /api/orders` (includes transaction handling to check and decrement stock safely).
- Secured routes with an API key check (except for a `/health` endpoint).
- Created a multi-stage `Dockerfile`.

### Web Application (`/book-store-web`)
- Initialized Next.js App Router project with Tailwind CSS and TypeScript.
- Created a modern, vibrant UI per best practices:
  - `BookCard` with visual cues for stock.
  - `SearchBar` with debounced input syncing with query parameters.
  - `CheckoutForm` integrated into the book details page.
- Configured data fetching functions using native `fetch` alongside caching settings.
- Created a multi-stage `Dockerfile` configured for standalone execution.

## Testing / Verification

> [!WARNING]
> Due to the Docker daemon not running on your host system currently, I could not automatically spin up the database and verify the flow end-to-end.

To verify manually:
1. Ensure Docker Desktop is running.
2. At the workspace root, run: `docker compose -f db.yml up -d`
3. Connect to MySQL (`root`/`himagbg`) and execute `book-store-api/database/schema.sql` and `book-store-api/database/seed.sql`.
4. In `book-store-api/`, run `go run cmd/api/main.go`.
5. In `book-store-web/`, run `npm run dev`.
6. Navigate to `http://localhost:3000` to interact with the application.
