# Public Transport Helper — Mathura

The existing blue-and-white frontend now reads the owner's existing transport backend. Layouts, styles, pages, routes and the DEMO assistant label are preserved. Database content is demo transport information, not a verified real-world service.

## Setup

```sh
bun install
bun run dev
bun run test
bun run build
```

Lovable runs its deployment checks automatically. The existing URL and **publishable** key are configured in `src/lib/supabase.ts`, as requested. No secret/service-role key, Lovable Cloud provisioning, SQL changes or new backend is used. Publishing was declined; no live deployment URL was created.

## Data and permissions

All hard-coded transport records were removed. `src/lib/supabase.ts` contains typed queries and one mapper for:

- `stops(id,name,landmark)`
- `routes(id,label,route_type,zone,fare_note,frequency_min)`
- `route_stops(route_id,stop_id,sequence,minutes_from_start,fare_from_start)`
- `departures(route_id,weekday,time)`
- `favourites(route_id)`

The route number is the actual `routes.id` (for example M1). Ordered cumulative route-stop fare/time fields determine full-route values; absent values remain absent rather than being invented. Route type and display name come from `route_type` and `label`. No manual seed/import is needed: the existing tables already contain data. No schema, policy, function or migration was created or changed.

React Query owns shared route data and favourites, including loading and full readable error states. The transport provider is browser-enabled after hydration; no server credentials or protected SSR calls are involved.

## Journey search

Empty, identical and unknown stop selections are rejected. Valid selections call `direct_routes` with `{ from_stop, to_stop }`. The RPC owns matching and direction: the client does not recalculate direct routes. Result stop sequences are taken inclusively from the already-loaded route_stops and joined to loaded stops. The RPC's `fare` and `travel_min` are displayed directly.

The inspected departure weekday field contains `Daily`. The app supports Daily, full/abbreviated weekday names and numeric values (0–6, with 7 as Sunday). It displays today's static origin departures first, or all stored departures with weekday labels if today has none. Display times stay HH:MM. There are no invented intermediate arrival predictions.

**Return-route note:** the existing database contains reverse services. Mathura Junction → Old Bus Stand returns E1 and M1; Old Bus Stand → Mathura Junction correctly returns E1R and M1R. Reversal must not be forced to show no routes when the RPC returns valid return services. GLA University ↔ Vishram Ghat is a verified no-direct-route pair in both directions.

## Saved routes

On startup, getSession is checked and signInAnonymously is called when needed. The SDK persists its anonymous auth session (persistSession and autoRefreshToken enabled), but favourites themselves are **not** stored in localStorage. The app selects route_id from favourites, inserts only `{ route_id }` and deletes by route_id. The database supplies user_id and applies its existing permissions.

Save checks existing records before insertion, tolerates duplicate-key code 23505 as already saved, and deduplicates displayed IDs. Shared optimistic updates keep every page and the badge in sync, roll back on failure, and re-read the backend after mutations. Full backend errors (message, details, hint and code) appear inline and are logged. Requests are not silently swallowed.

## Assistant

The unchanged DEMO assistant is rule-based, with no AI API. It answers from the same loaded records and calls direct_routes for two-stop questions. It uses database IDs, labels, route types, fare notes, cumulative fare values, frequency, stops and stored departures only. Suggested route questions use a current route ID instead of the removed MT-01 fixture.

## Verified results — December 9, 2026

- **14 automated tests passed**: validation, field mapping, absent values, exact RPC estimates and inclusive sequence, actual Daily weekdays, text/numeric weekdays, fallback schedules, HH:MM display, filtering, assistant stop order and full error messages, plus route smoke testing.
- Chromium loaded **16 stops and 12 routes** from the real backend.
- Valid pair Mathura Junction → Old Bus Stand returned **E1 and M1**, with RPC fares ₹15 and ₹14.
- Reverse pair returned **E1R and M1R**, not incorrect outbound matches. GLA University ↔ Vishram Ghat returned no direct routes in both directions.
- Identical stops displayed the existing validation message.
- M1 details displayed five ordered stops, stored landmarks and all six Daily departures starting at **06:40**.
- Anonymous sign-in and save/remove requests succeeded. Favourites survived refresh, showed one card rather than duplicates, and removal restored the empty state.
- Assistant answered a real two-stop RPC question and an M1 route question including stored departures.
- No page errors or console errors in the successful real-backend browser run.
- A deliberately failed save showed the full message/details/hint/code, logged the expected test error, and rolled the optimistic favourite back; a fresh reload confirmed it was not saved.
- All five existing pages were checked at 390px with no horizontal overflow; no styles were changed for the live-data integration.
- Lovable's latest automatic check reported **build OK**.

No claim is made that database demo routes are real-world accurate. Old fictional-seed screenshots/videos are superseded by this live-data version. No production URL was created because publishing was declined.
