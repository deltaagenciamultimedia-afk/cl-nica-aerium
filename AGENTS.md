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

- Specialty content and contact data live in src/lib/site.ts; pages read from it so copy changes happen in one place.
- Opening sections reserve space for the shared fixed transparent header so navigation integrates with each hero without covering its content.
- Scroll entrances use explicit data-reveal targets and one shared IntersectionObserver with Web Animations, plus child-list observation for route content; never mutate React-owned attributes, avoid nested targets, and cancel animations on reduced motion or keyboard focus so hydration and controls stay reliable.
- Clinic copy lives in src/lib/site.ts and ClinicOverview renders it on the homepage and the legacy clinic page so their content stays consistent.
- Homepage video motion stays in InteractiveVideoHero with tracked clip particles and pure helpers in hero-motion; initialize browser work after hydration, pause offscreen, and show the poster under reduced motion to keep SSR safe and motion accessible.
- The site-wide stethoscope uses a pointer-transparent SVG measured after hydration, pure cable geometry, and requestAnimationFrame scroll updates; its endpoint follows the shared footer appointment anchor, with a complete static path for reduced motion, so decoration never blocks navigation or causes hydration changes.
