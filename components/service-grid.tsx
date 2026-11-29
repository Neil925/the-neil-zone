import { services } from "@/lib/services"
import ServiceCard from "./service-card"

export default function ServiceGrid({ showLanOnly }: { showLanOnly: boolean }) {
  const publicServices = services.filter((service) => !service.lanOnly)
  const lanOnlyServices = services.filter((service) => service.lanOnly)

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {publicServices.map((service) => (
          <ServiceCard key={service.name} service={service} />
        ))}
      </div>
      {showLanOnly && (
        <div>
          <h2 className="mt-3 mb-2 text-xl font-bold">LAN Only Services</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {lanOnlyServices.map((service) => (
              <ServiceCard key={service.name} service={service} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
