# State patterns — reference notebook

Annotated examples from the co-writing sessions. Reference only: these files
are **not in the build** (markdown, and the packages they import aren't
installed yet). Delete once absorbed, or keep as house docs.

Mental model in one line each:

- **TanStack Query** = `HttpClient` + cache + auto-subscription. For data that
  came from a server.
- **Zustand** = a tiny `BehaviorSubject` where each component picks its own
  `pipe(map(...))`. No provider needed.
- **Context** = tree-scoped DI (see `next-themes` in `app/layout.tsx`).
- **Module singleton** = `providedIn: 'root'` with no ceremony
  (`lib/services.ts`).

---

## 1. TanStack Query

```bash
npm i @tanstack/react-query   # ~12 KB gzip, zero runtime deps — only when first needed
```

One provider, at the root, forever:

```tsx
// app/layout.tsx ("use client" wrapper component around it in practice)
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

const client = new QueryClient()

<QueryClientProvider client={client}>{children}</QueryClientProvider>
```

The provider only *injects* the cache object. `useQueryClient()` is a
`useContext` walk up the tree from the calling component — same
nearest-ancestor rule as every other context.

### The whole mental model

```text
get(["service-status"]):
  no entry                      → FETCH, await, serve
  entry, age <  staleTime       → serve cache          (fresh — no request, ever)
  entry, age ≥  staleTime       → serve cache NOW, refetch in background
                                   ↑ "stale-while-revalidate"
```

```text
t0   <StatusStrip> mounts   useQuery(["service-status"]) → MISS → request #1 starts
t0ms <ServiceGrid> mounts   useQuery(["service-status"]) → joins #1
t1                          response #1 → BOTH re-render    (one entry per key,
t2   both unmount                         entry kept 5 min    not one fetch per call)
t3   remount within 5 min   age < staleTime → instant render, ZERO requests
```

| Concept | Default | Meaning |
| --- | --- | --- |
| `staleTime` | 0 | how long data is "fresh" (no background refetch) |
| `gcTime` | 5 min | cache entry lifetime after last subscriber leaves |
| refetch triggers | focus, reconnect, mount | only fire if the entry is stale |
| `invalidateQueries()` | manual | marks stale + refetches — the `.next()` on a BehaviorSubject everyone watches |

### Query hook + the LAN-side route that backs it

The browser can't reach private IPs or hold Kuma's token. The portal server is
the only thing that speaks both languages: browser → apex route → LAN.

```tsx
// lib/queries.ts
import { useQuery } from "@tanstack/react-query"

export function useServiceStatus() {
  return useQuery({
    queryKey: ["service-status"],
    queryFn: () => fetch("/api/status").then((r) => r.json()),
    staleTime: 30_000,
    refetchInterval: 60_000, // the Kuma-era poll
  })
}
```

```tsx
// app/api/status/route.ts — Next route handler, runs on the LAN
export async function GET() {
  const results = await Promise.allSettled(
    SERVICES.map((s) => fetch(s.internalProbeUrl, { signal: AbortSignal.timeout(3000) }))
  )
  return Response.json(
    results.map((r, i) => ({
      name: SERVICES[i].name,
      status: r.status === "fulfilled" && r.value.ok ? "up" : "down",
    }))
  )
}
```

```tsx
// components/status-strip.tsx
export function StatusStrip() {
  const { data, isPending, isError } = useServiceStatus()
  if (isPending) return <Skeleton />
  if (isError) return <StatusDot status="unknown" /> // failed to ask ≠ down
  return <div>{data.map((s) => <StatusDot key={s.name} status={s.status} />)}</div>
}
```

### Mutation + invalidation (the P3 action-runner shape)

```tsx
const queryClient = useQueryClient()

const runAction = useMutation({
  mutationFn: (name: string) =>
    fetch(`/api/actions/${name}`, { method: "POST" }).then(handleTwoStepConfirm),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["service-status"] }),
})
```

---

## 2. Zustand

```bash
npm i zustand   # ~1 KB, no provider, module-singleton "service"
```

```ts
// stores/action-confirm.ts
import { create } from "zustand"

type ConfirmState = {
  pendingAction: string | null
  openConfirm: (action: string) => void
  closeConfirm: () => void
}

export const useConfirmStore = create<ConfirmState>((set) => ({
  pendingAction: null,
  openConfirm: (action) => set({ pendingAction: action }), // set() merges, like a partial next()
  closeConfirm: () => set({ pendingAction: null }),
}))
```

The hook is the injection; the selector is the `pipe(map(...))`:

```tsx
function ActionButton({ name }: { name: string }) {
  const openConfirm = useConfirmStore((s) => s.openConfirm) // re-renders: essentially never
  return <button onClick={() => openConfirm(name)}>Reboot host</button>
}

function ConfirmDialog() {
  const pendingAction = useConfirmStore((s) => s.pendingAction) // re-renders: only for this field
  if (!pendingAction) return null
  return <Dialog>Run {pendingAction}? <ConfirmButton /></Dialog>
}
```

Async + cross-slice reads live in the store (`get()` reads current state); for
*fetching* prefer `useQuery` — Zustand async is for client-driven flows:

```ts
export const useDraftStore = create<DraftState>((set, get) => ({
  actionToken: null,
  requestConfirm: async (action: string) => {
    const res = await startTwoStep(action)
    set({ actionToken: res.token })
  },
  execute: async () => {
    await finishTwoStep(get().actionToken)
  },
}))
```

Bigger apps split into slices — one `create()` composed from
`createAuthSlice` / `createPanelSlice` / …, selectors keep reads cheap.

---

## 3. Where each kind of state lives

| State | Lives in |
| --- | --- |
| service status, audit log, action list (server data) | `useQuery` |
| dialog open/closed, sidebar collapsed, draft form | Zustand |
| dialog-local form fields | `useState` in the closest component |
| theme (tree-scoped, rarely changes) | context (`next-themes`) |
| selected tab / filters, shareably | URL params |
| the service catalog itself | plain module (`lib/services.ts`) |
