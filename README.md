# CourierPool

CourierPool is a journey-first peer-to-peer parcel delivery marketplace. Carriers publish trips they already intend to take; senders match declared parcels to spare capacity on those journeys.

## Phase-one features

- Registration and login using signed JWTs in HTTP-only cookies
- Sender profile and carrier onboarding
- Journey publishing, ownership controls, browsing, filters, and sorting
- Parcel request creation with private receiver information
- Direct booking request, carrier acceptance/rejection, and delivery status progression
- Sender deliveries, carrier requests, journeys, profile, messaging placeholder, and admin-ready data model
- Responsive marketplace UI and seeded Ambala-area journeys

The prototype intentionally excludes payments, real KYC, government IDs, GPS, production messaging, and multi-hop routing.

## Stack

- Client: Next.js App Router, React, TypeScript, Tailwind CSS
- API: Express, TypeScript, Zod validation
- Data: Neon PostgreSQL with Prisma
- Auth: bcrypt password hashing, JWT session cookie

## Structure

```text
client/   Next.js application and reusable UI
server/   Express API, models, middleware, routes, and seed script
```

## Setup

Requirements: Node.js 20+, npm, and a Neon PostgreSQL project.

1. Copy `.env.example` to `.env` in the repository root.
2. Set a long random `JWT_SECRET` and your pooled Neon `DATABASE_URL`.
3. Install packages: `npm install`
4. Generate the Prisma client: `npm run db:generate -w server`
5. Apply the relational schema: `npm run db:push -w server`
6. Seed development data: `npm run seed`
7. Start both apps: `npm run dev`
8. Open `http://localhost:3000`. The API runs at `http://localhost:4000`.

Next.js reads public variables from `client/.env.local`. If the API is not at the default URL, add:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

The server reads root `.env` when started from the workspace. If your npm environment resolves it differently, copy the server variables into `server/.env`.

## Test accounts

After seeding, all accounts use password `Courier123!`:

- `aman@courierpool.dev` — verified carrier
- `simran@courierpool.dev` — verified carrier
- `rahul@courierpool.dev` — verified carrier
- `sender@courierpool.dev` — sender

Search `Ambala` to `Mohali` on `2026-08-25` to see populated results.

## Useful commands

```bash
npm run dev
npm run build
npm run typecheck
npm run seed
```

## Security notes

## Public deployment from GitHub

The repository includes `render.yaml`, which creates two Git-connected Render services: the Next.js website and Express API. Neon remains the database. Create a Render Blueprint from this repository and provide `DATABASE_URL` when prompted; Render generates `JWT_SECRET` automatically. Each push to the connected branch triggers a deployment.

- Website: `https://courierpool-kulraj-5141-5141.onrender.com`
- API: `https://courierpool-api-kulraj-5141-5141.onrender.com/api`

Never commit `.env` or the Neon connection string to GitHub.

## Security notes

Passwords are never returned by the API. Protected endpoints validate authentication and ownership, booking access is limited to participants, and public journey responses do not contain receiver details. Prototype verification is simulated; do not enter real KYC documents.

## Next iterations

Stored booking messages, richer notifications, file evidence, map/geocoding support, OTP handoffs, payments, and route-overlap matching can be introduced behind the existing service and booking-leg boundaries.
