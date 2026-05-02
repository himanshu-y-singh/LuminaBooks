requirements.md:  
Task: Build a full-stack Book Store Application named ""LuminaBooks"". The Web Frontend must act as a pure consumer of the Backend API.  

# Project Architecture & Deployment  

Workspace Root: Two distinct projects: /book-store-web and /book-store-api.  

# Backend API (/book-store-api)  

Stack: Go (Golang) with Gofiber framework, GORM for MySQL and Redis for caching.  

Architecture:   

- Standard Go layout (/cmd, /internal/handlers, /internal/models, /internal/repository).  

- The API will enforce API key. The API key will be externalized as environment variable (i.e. .env).  

Database Schema: Create a database/schema.sql defining:    

books: id, title, author, description, price, stock, cover_url.    

orders: id, book_id, quantity, total_price, status, created_at.  

 

## Endpoints:  

 

GET /api/books: Supports query params for searching/filtering.    

GET /api/books/:id: Returns full book metadata.    

POST /api/orders: Handles the purchase logic and updates book stock.  

 

3. Web Application (/book-store-web)  

Stack: Next.js (App Router), TypeScript, Tailwind CSS.  

 

Web Application data access:   

- The web application will not have direct access to the database or cache. The web application will obtain all the information from the API.   

- The web application will perform server side API calls.  

- The API requires API Key. The web application will obtain API from environment variables (i.e. .env)  

 

Strict Constraint: Zero direct database access. All data fetching (Server-side or Client-side) must be performed via fetch() requests to the book-store-api.  

 

Environment Variables: Use API_INTERNAL_URL (for Server-side fetches within Docker) and NEXT_PUBLIC_API_URL (for client-side interactions).  

 

# Features:  

 

Home/Browse: Fetches book list from API.    

Search: Real-time search by calling the API filter endpoint.    

Book Details: Dynamic route [id] fetching data from /api/books/:id.  

Checkout: A ""Purchase"" button that sends a JSON payload to the API's order endpoint.  

 

# Documentation & Setup  

Dockerfiles: Multi-stage builds for both Go (binary) and Next.js (standalone).    

README.md (API): Instructions for Go module sync, .env setup, and running migrations.  

README.md (Web): Instructions for NPM install and configuring the API base URL.    

Seed Data: Provide a small Go script or SQL file to populate the DB with 5 sample books.    

Important Developer Note  

Since you are using Next.js App Router inside Docker, keep this in mind:    

Server-Side Fetching: When Next.js renders a page on the server, it will try to call http://book-store-api:8080 (the Docker service name).    

Client-Side Fetching: When the user's browser clicks a button, it will try to call http://localhost:8080 (the mapped port)."  

 

# UI/UX Design  

 

- See the guidelines on ./ui-design/DESIGN.md and and UI mocks on ./ui-design folder  

 

# User Stories:  

 

### 1. Browsing & Discovering Books (Home / Browse page)  

 

- **As a** visitor to LuminaBooks, **I want** to see a list of available books on the home page, **so that** I can start browsing the catalog immediately. _(Implied: paginated or limited list fetched from GET /api/books)_  

- **As a** potential customer, **I want** to view essential book information (title, author, price, cover image) in a grid/list view, **so that** I can quickly evaluate which books interest me.  

 

### 2. Searching & Filtering Books  

 

- **As a** customer looking for specific books, **I want** to perform a real-time search by entering keywords (title/author/description), **so that** I can quickly find relevant books without browsing the entire catalog. _(Frontend calls GET /api/books with query params)_  

- **As a** user refining my search, **I want** the search results to update dynamically as I type or apply filters, **so that** I get instant feedback and an efficient discovery experience.  

 

### 3. Viewing Book Details  

 

- **As a** interested visitor, **I want** to click on a book from the list and see its full details page, **so that** I can read the description, check the current stock, price, author, and cover image before deciding to buy.  

- **As a** customer on the book detail page, **I want** to see a large cover image and clear availability status (e.g. "In stock", "Low stock", "Out of stock"), **so that** I can make an informed purchase decision.  

 

### 4. Purchasing / Ordering Books (Checkout flow)  

 

- **As a** customer who found a book I want, **I want** to click a "Purchase" / "Buy Now" button on the book detail page, **so that** I can initiate the purchase process for that specific book.  

- **As a** customer during checkout, **I want** to specify the quantity of the book I wish to buy, **so that** I can purchase more than one copy if needed.  

- **As a** customer completing a purchase, **I want** to confirm my order (quantity + total price) by submitting it, **so that** my purchase is registered and stock is reduced accordingly. _(Frontend sends POST /api/orders with book_id + quantity)_  

- **As a** customer after submitting an order, **I want** to receive immediate feedback whether the order was successful or failed (e.g. insufficient stock), **so that** I know the outcome right away.  

- **As a** customer who attempted to buy more books than available, **I want** to see a clear error message (e.g. "Only X copies left" or "Out of stock"), **so that** I understand why the purchase failed and can adjust my quantity.  

 

### 5. Non-functional / Developer & Operational Stories (still functional from system perspective)  

 

- **As a** developer working on the frontend, **I want** the Next.js app to use the correct API base URL depending on context (internal Docker name vs public/client), **so that** server-side rendering and client-side fetching both work correctly in development, production, and Docker environments.  

- **As a** developer setting up the project, **I want** seed data (at least 5 sample books) to be easily loadable into the database, **so that** I can quickly test browsing, search, and ordering functionality without manual data entry.  

- **As a** operations person / DevOps engineer, **I want** the entire application stack (web + api + redis + mysql) to start with one docker compose up command, **so that** local development and demo environments are consistent and easy to spin up.  

 

# Non-functional requirements  

 

- The web UI app will not have access to cache or database directly. It will only have access to the API. The web app will obtain all data from the API.  

- The API will have access to cache and database.  

- Implement CORs in the API to allow the web app to access it.  

- MySQL is installed and running on port 3306.  

- Do not use docker-compose. Use docker and dockerfile to build and run the application.  

- During development, the applications will be deployed in docker in a local machine. In production these applications will deploy to Cloud Run.