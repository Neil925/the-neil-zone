# LAN detection — how the portal knows who is in the house

The portal hides `lanOnly` service cards from the public internet. The check
runs on the **server**, because a browser cannot reliably know where it sits,
and hiding client-side would be cosmetic (the links ship in the HTML anyway).

## The signal

nginx knows the truth: `$remote_addr` is the **TCP peer address** of the
incoming connection — the client cannot forge it (a fake IP can't complete a
TCP handshake). LAN visitors arrive direct (hairpin NAT through the router or
split DNS), so their peer address is `192.168.x.x`. The Next app must not
judge IPs itself; nginx judges and tells it via a header.

## nginx side (CT 100 — Neil applies)

Two snippets. `map` lives in the **http** context, e.g.
`/etc/nginx/conf.d/portal-lan.conf`:

```nginx
map $remote_addr $client_is_lan {
    default         0;
    "~^192\.168\."  1;
}
```

The apex vhost passes it through:

```nginx
location / {
    proxy_pass http://<portal-host>:3000;
    include snippets/proxy.conf;
    proxy_set_header X-Client-Is-Lan $client_is_lan;
}
```

## Next side (done)

`app/page.tsx` reads the header server-side and renders accordingly. Note:
reading request headers opts the page into **dynamic rendering** — it is no
longer prerendered/cached, which is exactly right, since the answer differs
per visitor. Do not add `export const dynamic = "force-static"` later; that
would bake one visitor's answer for everyone.

## Caveats

- **Cloudflare:** if the apex record is orange-cloud, *every* request —
  including from the couch — enters via CF edges, so `$remote_addr` is a CF
  range, not `192.168.x`, and the LAN section stays hidden for family on LAN.
  Workarounds, in order of preference: grey-cloud the apex record (it is only
  a link page), or have LAN clients resolve `theneil.zone` to `192.168.1.10`
  via UDM DNS override / hosts, or accept that LAN cards require VPN/split
  DNS.
- **Hairpin source:** verify the UDM's NAT loopback preserves the client's
  source address. Test once from a LAN machine and check the CT 100 access
  log for the real `192.168.x.x` value in `$remote_addr`.
- **Dev:** no nginx exists, so dev is treated as LAN
  (`process.env.NODE_ENV === "development"` in `app/page.tsx`).

## Why not…

- `X-Forwarded-For` directly: the incoming header is client-controlled unless
  nginx overwrites it; `$remote_addr` + a dedicated header avoids the trap.
- JS probing a LAN-only URL from the browser: flaky, slow, and reveals the
  admin URLs in the shipped HTML regardless. Server-side = never in the HTML.
