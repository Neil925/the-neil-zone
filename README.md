# theneil.zone — Portal

The public portal for the homelab, served at [`theneil.zone`](https://theneil.zone).
A service directory — cards with links and status dots — plus Markdown (MDX)
side pages. Public, no login, and it links to services rather than proxying
them.

Currently in P1: the scaffold is fresh and the portal is being built.

## Stack

- [Next.js 16](https://nextjs.org) — App Router, React 19, TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) — CSS-first config in `app/globals.css`
- [shadcn/ui](https://ui.shadcn.com) — `base-mira` style on
  [Base UI](https://base-ui.com) primitives, vendored into `components/ui/`
- [next-themes](https://github.com/paulshen/next-themes) — light/dark/system
  (press <kbd>d</kbd> in dev to toggle)

Requires Node.js 20+ (22+ recommended; that's what production will run).

## Development

```bash
npm run dev        # dev server (Turbopack)
npm run build      # production build
npm start          # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm run format     # prettier --write
```

## Adding components

Vendored shadcn primitives live in `components/ui/`:

```bash
npx shadcn@latest add <name>
```

Two rules keep this project small:

- **`components/ui/` is what the library knows; `components/` is what the
  domain knows.** `ServiceCard`, `StatusDot`, `PageShell` and friends are
  handwritten — the registry has no idea what a homelab service is. Only reach
  for `shadcn add` when a component needs real accessibility behavior
  (dialogs, dropdowns, toasts), not because it looks nice.
- **Vendored files are starting points.** They're your code: rename them,
  flatten them, delete variants you don't use.

## Conventions

- Formatting is Prettier (no semicolons, double quotes, 80 cols, sorted
  Tailwind classes) — run `npm run format` before committing.
- Service cards get their data from a single typed source (`lib/services.ts`),
  not from markup.
- Each service carries a status: `up` | `down` | `unknown`. Everything is
  `unknown` until a monitoring backend (Uptime Kuma) exists to feed it.
- The portal links to services; it never embeds or proxies them.

## Deployment (planned)

Plain Node process — no Docker, to keep Proxmox maintenance light — on its own
LXC (CT 107), behind an nginx apex vhost on the existing proxy CT using the
`*.theneil.zone` wildcard cert. Deployments are Neil + Damien's (AD10).
