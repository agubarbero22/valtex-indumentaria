import { Card } from "@/components/ui/card"
import { ShieldCheck, Headset, Star, Award, Clock, ChartNoAxesCombined, } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Calidad Garantizada",
      description:
        "Garantizamos calidad a través de una cartera de proveedores serios, con certificaciones y trayectoria en el mercado laboral.",
    },
    {
      icon: Headset,
      title: "Asesoramiento",
      description:
        "Acompañamos a cada cliente a elegir las prendas, calzados y EPP mas adecuados según su actividad y normativa.",
    },
    {
      icon: Award,
      title: "Marcas Lideres",
      description:
        "Nuestro catálogo reúne marcas líderes y productos probados en campo, asegurando la mejor combinación de seguridad y durabilidad.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Competitividad",
      description:
        "Aseguramos una excelente competitividad en precios, con opciones adaptadas a distintos rubros y necesidades.",
    },
    {
      icon: Clock,
      title: "Cumplimiento",
      description:
        "Cumplimos con los tiempos comprometidos y mantenemos una comunicación clara durante todo el proceso.",
    },
    {
      icon: Star,
      title: "Experiencia",
      description:
        "Más de 20 años acompañando a empresas de distintos rubros con soluciones confiables en indumentaria y seguridad laboral.",
    },
  ]

  return (
    <section id="features" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-foreground mb-4 text-balance">
            Porque elegir Valtex?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Más que un simple proveedor: somos su socio de confianza en materia de seguridad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 bg-card group">
                <div className="mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:scale-110">
                    <Icon className="h-6 w-6 text-accent transition-colors duration-300 group-hover:text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
