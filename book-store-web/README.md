# LuminaBooks Web

This is the Next.js frontend for the LuminaBooks application.

## Setup

1. Run `npm install`
2. Ensure the API is running locally on port `8080`.
3. Check the `.env` file to verify API URLs and keys.
4. Run the application:
   ```bash
   npm run dev
   ```

## Docker

To build the docker image:
```bash
docker build -t lumina-web .
docker run -p 3000:3000 --env-file .env lumina-web
```
