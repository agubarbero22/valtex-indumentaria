import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Categories() {
  const categories = [
    {
      icon: "/images/icons/Icono1.png",
      title: "Proteccion Personal",
      description:
          "Cascos, guantes, protectores auditivos, respiradores, protectores oculares entre otros EPP esenciales para la industria.",
      products: "120+ Products",
    },
    {
      icon: "/images/icons/Icono2.png",
      title: "Indumentaria Laboral",
      description:
          "Uniformes y prendas técnicas de alta resistencia, desarrolladas para cumplir con las exigencias de cada sector industrial.",
      products: "250+ Products",
    },
    {
      icon: "/images/icons/Icono3.png",
      title: "Calzado de Seguridad",
      description: "Zapatos y botines de seguridad certificados. Protección, confort y durabilidad a cada paso.",
      products: "180+ Products",
    },
    {
      icon: "/images/icons/Icono4.png",
      title: "Uniformes",
      description: "Remeras, chombas, camisas, chalecos, buzos y abrigos pensados para soportar el uso intensivo.",
      products: "340+ Products",
    },
    {
      icon: "/images/icons/Icono5.png",
      title: "Personalizacion",
      description: "Estampamos tus prendas en serigrafia (taller propio), bordado o DTF de acuerdo a tu necesidad. ",
      products: "200+ Products",
    },
    {
      icon: "/images/icons/Icono6.png",
      title: "Reflectivo",
      description:
          "Mayor visibilidad: chalecos, cintas y accesorios pensados para trabajar con seguridad en cualquier condición.",
      products: "95+ Products",
    },
  ]

  return (
      <section id="categories" className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-foreground mb-4 text-balance">
              Soluciones Integrales
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Conozca nuestra línea de indumentaria, calzado y elementos de seguridad certificados. Cada producto responde
              a las normas más exigentes de la industria.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                      <img
                          src={category.icon}
                          alt={category.title}
                          className="h-12 w-12 object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{category.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{category.description}</p>
                    </div>
                  </div>
                </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Descargar Catalogo
            </Button>
          </div>
        </div>
      </section>
  )
}
