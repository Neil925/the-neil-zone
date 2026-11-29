import { headers } from "next/headers"
import ServiceGrid from "@/components/service-grid"

export default async function Page() {
  const headersList = await headers()
  // nginx computes this from the TCP peer address (see docs/lan-detection.md) —
  // clients cannot forge it. No nginx in dev, so treat dev as LAN.
  const isLan =
    headersList.get("x-client-is-lan") === "1" ||
    process.env.NODE_ENV === "development"

  return (
    <div>
      <h1 className="text-3xl font-bold">The Neil Zone</h1>
      <p className="mb-2 text-lg text-muted-foreground">
        All things hosted on{" "}
        <span className="cursor-pointer text-blue-700 underline">
          theneil.zone
        </span>
        .
      </p>
      <ServiceGrid showLanOnly={isLan} />
    </div>
  )
}
