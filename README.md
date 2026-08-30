# Zealthy Frontend

React (Vite + TypeScript + Tailwind) frontend for the Zealthy mini-EMR / Patient Portal exercise.

Pairs with the API at [`zealthy-backend`](../zealthy-backend) (must be running for this app to do anything useful).

## Routes

- **`/`** — Patient Portal login (email + password)
- **`/portal`** — summary: basic info + anything within the next 7 days
- **`/portal/appointments`** — full appointment schedule, next 3 months
- **`/portal/prescriptions`** — prescriptions + refill schedule, next 3 months
- **`/admin`** — mini-EMR, unauthenticated per the exercise spec: patients table
- **`/admin/patients/new`** — create a patient (sets their portal login password)
- **`/admin/patients/:id`** — patient detail: edit info, full appointment/prescription CRUD (create, edit, end a recurring series, delete)

## Setup

```bash
npm install
cp .env.example .env    # ZEALTHY_API_URL, defaults to http://localhost:4000
npm run dev               # http://localhost:5173
```

Start the backend first (see [`../zealthy-backend`](../zealthy-backend)) — the portal login and every admin/patient page call it directly.

Seeded login credentials for the Patient Portal:

| Email | Password |
|---|---|
| mark@some-email-provider.net | Password123! |
| lisa@some-email-provider.net | Password123! |

## Deploying

Any static host works (Vercel, Netlify). This repo includes `vercel.json` with an SPA rewrite so client-side routes like `/admin/patients/3` resolve correctly on refresh.

1. Set the `ZEALTHY_API_URL` environment variable on the host to your deployed backend's URL.
   (Not `VITE_API_URL` — Vite's default `VITE_` prefix is on Vercel's list of recognized
   framework prefixes and can be blocked/flagged there; `vite.config.ts` configures a custom
   `ZEALTHY_` prefix instead, which still gets exposed to the client the same way.)
2. Build command: `npm run build`, output directory: `dist`.
