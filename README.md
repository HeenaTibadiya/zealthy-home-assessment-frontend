# Zealthy Frontend

This is the frontend part of my Zealthy coding exercise. Built with React (using Vite) and
TypeScript, styled with Tailwind CSS.

There are two parts to it:
1. A **Patient Portal** at `/` — a patient logs in and can see their upcoming appointments and
   prescriptions.
2. An **admin section** at `/admin` — where staff manage patients, appointments, and
   prescriptions. No login here, since the exercise instructions said this part didn't need auth.

This app needs the backend running too — see [zealthy-backend](https://github.com/HeenaTibadiya/zealthy-home-assessment-backend).
Without it, nothing here actually loads any data.

## Pages

- `/` — login page for patients
- `/portal` — after logging in, a quick summary of what's coming up in the next 7 days
- `/portal/appointments` — full list of upcoming appointments (next 3 months)
- `/portal/prescriptions` — full list of prescriptions and their refill dates
- `/admin` — table of all patients
- `/admin/patients/new` — form to add a new patient (you set their password here too, so they
  can log into the portal)
- `/admin/patients/:id` — one patient's full info, plus add/edit/delete for their appointments
  and prescriptions

## Running it locally

```bash
npm install
cp .env.example .env
npm run dev
```

Runs on http://localhost:5173. Make sure the backend is running too — it defaults to expecting
it at http://localhost:4000 (change that in `.env` if needed).

Test logins already seeded in the database:
- mark@some-email-provider.net / Password123!
- lisa@some-email-provider.net / Password123!

## Deploying

I deployed mine on Vercel. It's a plain Vite app so most of the defaults just work — a couple of
things worth knowing though:

- You need to set an environment variable called `ZEALTHY_API_URL` pointing at wherever the
  backend is hosted. I didn't call it `VITE_API_URL` (Vite's usual convention) because Vercel
  specifically flags/blocks that name, so I changed the prefix Vite looks for in
  `vite.config.ts` instead.
- There's a `vercel.json` already in the repo that fixes routing so refreshing a page like
  `/admin/patients/3` doesn't 404.
