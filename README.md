# Public Transport Helper — Mathura

A frontend-only demo for students and visitors: journey planning, route directory, ordered route details, saved favourites and a clearly labelled rule-based assistant. All routes, fares, durations, frequencies and times are **fictional**, not verified transport services. The welcome-page image is an AI-generated Mathura-inspired illustration.

## Setup

Requires Bun and a current Node.js runtime.

```sh
bun install
bun run dev
bun run test
bun run build
```

Lovable runs the preview and deployment checks automatically. Publish through Lovable when ready; no API keys, database or external accounts are required.

## Pages

- `/`: introduction, quick journey search, popular connections and three-step guide.
- `/plan`: validated stop selection, swap/clear, all direction-correct direct journeys, segment estimates and sample origin times.
- `/routes`: route number/name/stop search with Bus, Shuttle and Express filters.
- `/routes/$routeId`: ordered stop timeline, full-route demo fare/duration and sample departures. Unknown IDs show an unavailable state.
- `/saved`: browser-local favourites and empty/loading states.
- The demo assistant is available on every page; suggested questions and typed questions use the same seed data. No live AI calls.

## Seed data and calculations

`src/lib/transport.ts` is the single source for 10 stops, 6 routes, ordered `routeStops` and 36 sample `departures`. MT-01 City Connect, MT-02 Vrindavan Express, MT-03 Campus Shuttle, MT-04 Temple Trail, MT-05 Vrindavan Local and MT-06 Mathura Return are illustrative services only. No seeding happens on page load.

A direct match requires the starting stop to precede the destination in a route's ordered stops. The journey segment includes both endpoints. Segment fare and duration are rounded-up proportional fractions of full-route demo estimates. Sample departure times refer to the origin, not boarding-time predictions at intermediate stops. Frequency is an illustrative property, not an inferred schedule.

## Storage and permissions

Favourites persist as a deduplicated array of valid route IDs under `mathura-transport-favourites` in localStorage. The shared provider updates immediately and listens for other-tab changes. Malformed data is safely ignored. If storage is disabled, favourites work for the visit and a warning is shown. No login, geolocation permission, cloud backend, analytics tracking or private key is required. Data remains on the browser; clearing site storage removes favourites. Google Fonts is requested for typography.

## Testing

Automated tests cover empty/identical/invalid selections, all direct matches, direction, selected segments and estimates, route number/name/stop search, type filters, empty results, duplicate prevention, saving/removing, stored-data restoration, malformed storage, assistant responses and seed integrity. The routing smoke test checks `/`.

Verified on December 9, 2026:

- **20 automated tests passed** across the transport rules and routing smoke tests.
- Chromium verified empty/identical stop validation, swap, clear, direct results, no-route results, details and six sample departure labels.
- Saved a route, opened favourites, refreshed, confirmed persistence, removed it and confirmed the empty state.
- Verified all three type filters, stop search, no-match search and clear filters.
- Verified suggested and typed assistant replies and invalid route handling.
- Verified mobile navigation and absence of horizontal overflow on Home, Plan, Directory, Details and Saved at 390px; checked Home at 768px and desktop.
- No browser page errors in the end-to-end check. Lovable's latest automatic deployment check reported `build OK`.

These checks verify the fictional demo frontend, not real-world transport accuracy or an already published deployment.

## Later integration

The typed transport entities and isolated pure domain functions can be backed by a future database without changing page contracts. No backend is implemented at this stage.

## Super 300 assignment alignment

Objective: provide a curated local route directory and simple stop-to-stop suggestions with clearly labelled static schedules. The four required pages are present, alongside a welcome page. The assistive feature is a **labelled rule-based mock**, not an API.

### Required records

| Assignment record | Frontend source | Notes |
| --- | --- | --- |
| `stops(id,name,landmark)` | `stops` | 10 fictional demo boarding descriptions; not verified boarding locations. |
| `routes(id,label,fare_note)` | `routeRecords` | Derived from the canonical routes; full-route and segment fares are fictional. |
| `route_stops(route_id,stop_id,sequence)` | `route_stops` | Ordered, zero-based sequence; derived from the same stop arrays. |
| `departures(route_id,weekday,time)` | `departureRecords` | 252 static entries: six routes × seven days × six times. |
| `favourites(user_id,route_id)` | `favouriteRecords(ids)` | Derived from browser storage; `browser-local-demo` is not an authenticated user. |

Seed instruction: import these exports from `src/lib/transport.ts`; no database migration, manual import or runtime seeding is needed for the current frontend. Route Details supports weekday selection. All seven days deliberately share the same fictional six-time schedule for simplicity.

### Six completed acceptance test results

| # | Acceptance scenario | Result |
| --- | --- | --- |
| 1 | Empty, identical and invalid journey stops are rejected. | PASS — automated validation tests; empty and identical inputs also exercised in Chromium. |
| 2 | Mathura Junction → Vishram Ghat finds MT-01; reverse direction does not incorrectly match it. | PASS — automated direction tests and browser direct/no-route flows. |
| 3 | Route number, name and stop search combine with Bus/Shuttle/Express filters; clear resets six routes. | PASS — automated search/filter tests and browser searches/filter/reset. |
| 4 | Details show ordered stops, landmarks, fictional fare notes and six static times per weekday. | PASS — record tests and browser details/weekday verification. |
| 5 | Save, refresh, remove and malformed/duplicate favourites behave correctly. | PASS — storage tests and browser refresh/removal, including details-page actions. |
| 6 | Labelled mock assistant answers route, student and ordered-journey questions from seed data. | PASS — automated assistant tests and browser suggested/typed questions. |

### Viva demo script

1. Open Plan Journey and explain the fictional demo data notice.
2. Select Mathura Junction and Vishram Ghat, then Find routes.
3. Show MT-01 and its ordered segment. Explain `startIndex >= 0 && endIndex > startIndex`.
4. Open details, read the landmarks and select a different weekday. Explain static origin schedules, not live arrivals.
5. Save MT-01; open Saved Routes, refresh and show it persists; remove it.
6. Ask the DEMO assistant about MT-01 and explain that deterministic rules use the same data, not an AI API.

The earlier brief explicitly defers a backend. The assignment's backend step is therefore not implemented unless that scope is changed; there are no accounts or server-stored favourites. Publishing and final screenshots are separate submission steps.
