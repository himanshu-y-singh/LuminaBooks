# LuminaBooks Implementation Plan

This plan details the steps to build the LuminaBooks application according to the requirements specified. The project consists of a Go-based Backend API and a Next.js Web Frontend.

## User Review Required

> [!IMPORTANT]
> The requirements specify "MySQL is installed and running on port 3306" and "Do not use docker-compose. Use docker and dockerfile to build and run the application." This means we need to manually start a Redis instance via docker and connect our containers using docker networking or host networking for local development. Is this approach acceptable, or should we script the startup process using a bash script?

## Open Questions

> [!WARNING]
> The requirements mention UI mocks in `./ui-design` folder, but this folder currently does not exist. Do you have mockups, or should I generate a premium design using Tailwind CSS based on general best practices?
> 
> Also, what should the initial sample data for the books look like? Should I just generate 5 dummy books?

## Proposed Changes

### Database Setup & Schema
- Create `database/schema.sql` with `books` and `orders` tables.
- Create a `database/seed.sql` with 5 sample books to populate the database.

### Backend API (`/book-store-api`)
- Initialize a new Go module.
- Setup Go Fiber for HTTP routing.
- Setup GORM for MySQL data access.
- Setup go-redis for caching (Optional but recommended for the books list).
- Implement standard layout:
  - `/cmd/api/main.go`
  - `/internal/models`
  - `/internal/handlers`
  - `/internal/repository`
- Endpoints:
  - `GET /api/books` - List/Search books.
  - `GET /api/books/:id` - Book details.
  - `POST /api/orders` - Purchase logic and stock update.
- Middleware: API Key enforcement via `.env` and CORS.
- Dockerfile: Multi-stage build for Go binary.

### Web Application (`/book-store-web`)
- Initialize Next.js project using App Router, TypeScript, and Tailwind CSS.
- Configure `.env` with `API_INTERNAL_URL` and `NEXT_PUBLIC_API_URL` and the API Key.
- Setup Server-Side API fetching utilities.
- Pages:
  - `app/page.tsx` (Home): Browse and real-time search.
  - `app/books/[id]/page.tsx` (Book Details): Detail view, availability status, and Checkout button.
- Components:
  - `BookCard`: Grid/list view component.
  - `SearchBar`: Real-time filtering.
  - `CheckoutForm`: Purchase process with quantity selector.
- Dockerfile: Multi-stage build for Next.js standalone mode.

### Documentation
- `book-store-api/README.md`
- `book-store-web/README.md`

## Verification Plan

### Automated Tests
- Build both Docker images manually.
- Run the API container and Web container.
- Test endpoint responses via standard `curl` or browser.

### Manual Verification
- Navigate to the Home page and ensure books load from the API.
- Test the real-time search feature.
- Navigate to a book detail page.
- Test the purchase flow and ensure the database stock is updated accordingly.
- Verify error states (e.g. out of stock).
