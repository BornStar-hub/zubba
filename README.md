# ZUBBA MVP — Milestone 1

This is the initial passenger ride-request flow. It is a Next.js mobile-first web app with a Supabase persistence layer.

## Run locally
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and enter your Supabase project URL and anon key.
4. In Supabase SQL Editor, run `supabase/schema.sql`.
5. Run `npm run dev` and open http://localhost:3000.

## Current scope
- Passenger ride request form.
- Server-side validation.
- Ride request stored in Supabase.
- Confirmation with request reference and pending status.

## Not implemented yet
- Passenger accounts, driver accounts, driver verification, driver acceptance dashboard, live GPS, payments, notifications, admin dashboard.
- The form does not currently dispatch a request to a driver. It only stores a pending request.

## Important production note
This is a development starter, not a production-ready transport service. Before public launch, implement authenticated user roles, secure server-side authorization, driver/vehicle/operating-permit verification, privacy controls, abuse prevention, operational support and applicable South African transport/legal requirements. Do not place a Supabase service-role key in browser code.
