import type { Service } from "@/lib/services"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "./ui/card"
import StatusDot from "./status-dot"

interface ServiceCardProps {
  service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <a href={service.url}>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold">{service.name}</CardTitle>
          <CardAction>
            <StatusDot status={service.status} />
          </CardAction>
          <CardDescription>
            <p className="font-bold text-blue-700 underline">{service.url}</p>
            <p>{service.description}</p>
          </CardDescription>
        </CardHeader>
      </Card>
    </a>
  )
}
