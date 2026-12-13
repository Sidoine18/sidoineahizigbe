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

## Immersive frontend
- Keep Vercel's Nitro target in vite.vercel.config.ts and build:vercel; a separate target preserves the existing Lovable deployment configuration.
- Use DocumentVisual for document and project image previews; its accessible dialog keeps original proportions, keyboard dismissal and focus restoration consistent across pages.
- Shared page scroll animations are owned by ScrollScrubSite with native scroll, reversible GSAP scrub timelines and media-query cleanup; explicit cinematic markers avoid competing animation engines and the immersive journey keeps its own driver.
- Keep the home WebGL experience in `src/components/immersive`, lazy-loaded on the non-SSR home route; one Canvas avoids duplicate renderers and preserves the existing page architecture.
- Own scroll choreography in the pure `journey-model` module; GSAP ScrollTrigger scrubs one mutable progress value and R3F draws it on demand so reverse scrolling is deterministic and resting scenes do not run continuously.
- Resolve Three.js material colors from global semantic CSS tokens; this prevents a separate 3D palette from drifting away from the site's design system.
- Keep the complete timeline and direct page navigation outside WebGL, with a static portrait alternative for reduced motion, unavailable WebGL or context loss; content must remain usable without a renderer.
- For home verification, read `[data-journey-progress]` and `[data-scene-ready="true"]`, scroll forward and backward, and check ScrollTrigger cleanup after leaving the page; these attributes are the live experience signals.
- Non-home pages share one fixed, lazy `SiteSpace` WebGL backdrop mounted in `__root` (skipped on `/`, reduced motion or no WebGL); the home journey keeps its own Canvas so only one renderer exists per page.
