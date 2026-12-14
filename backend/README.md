# EstateHub Backend

Node.js + Express API backed by Supabase PostgreSQL. MongoDB/Mongoose have been removed from the active backend.

## Setup

1. Copy `.env.example` to `.env`.
2. Set `SUPABASE_URL` and the server-only Supabase Secret API key (`SUPABASE_SERVICE_ROLE_KEY`).
3. Set the Cloudinary credentials for image uploads.
4. Run `npm install` and `npm run dev`.

The API validates Supabase access tokens on create/update/delete and `/mine`. It checks property ownership before update/delete. Never expose the service key to the browser.
