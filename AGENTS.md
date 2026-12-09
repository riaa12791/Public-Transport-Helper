<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Transport frontend architecture
- Keep transport types and pure helpers in `src/lib/transport.ts`; load records and map existing backend fields only in `src/lib/supabase.ts` so every page uses the same live data.
- Use the root React Query providers for transport and anonymous-session favourites; save only route_id to the existing backend, never store favourites in localStorage.
- Use the `/routes` layout with an Outlet, its index for the directory, and `$routeId` for details so navigation remains typed.
- Keep visual styling in global semantic tokens and shared transport styles; use the existing Button for actions.
- Use the existing direct_routes RPC for journey matching and preserve its sequences, fares and travel minutes; never recalculate direct matches on the client.
- Interpret stored departure weekdays, including Daily, text and numeric values; prefer today's departures and otherwise show all with weekday labels.
- Use only the existing backend publishable client; do not modify its schema, policies, functions or migrations, or enable another backend.
