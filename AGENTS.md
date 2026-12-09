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
- Keep all demo transport entities and pure search/filter/assistant logic in `src/lib/transport.ts` so every page uses the same data.
- Keep favourite state in the root provider and persist only validated route IDs in browser storage; this stage has no Cloud backend.
- Use the `/routes` layout with an Outlet, its index for the directory, and `$routeId` for details so navigation remains typed.
- Keep visual styling in global semantic tokens and shared transport styles; use the existing Button for actions.
- Export the assignment-shaped records as projections of the canonical seed entities, and use a browser-local demo user identifier until real authentication exists.
- Store departures with explicit weekdays and filter the details schedule by the selected weekday; static demo times never imply live arrival predictions.
