import type { Service } from "@/lib/services"
import { cn } from "cn"

interface StateAttributeData {
  label: string
  style: string
}

type StatusOptions = NonNullable<Service["status"]>
type DotState = StatusOptions | "unknown"

const dotAttributes: Record<DotState, StateAttributeData> = {
  up: { label: "Online", style: "bg-emerald-500 dark:bg-emerald-400" },
  down: { label: "Offline", style: "bg-red-500 dark:bg-red-400" },
  unknown: {
    label: "Status Unknown",
    style: "border-2 border-muted-foreground/40",
  },
}

export default function StatusDot({ status }: { status: Service["status"] }) {
  const currentStatus: DotState = status ?? "unknown"
  const { label, style: dotStyle } = dotAttributes[currentStatus]
  const style = cn(`inline-block size-2.5 rounded-full`, dotStyle)

  return <span role="img" title={label} aria-label={label} className={style} />
}
