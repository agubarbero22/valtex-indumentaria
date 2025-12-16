import { Button } from '@/components/ui/button'
import { ArrowRight, Shield } from 'lucide-react'

export function Hero() {
  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/industrial-workers-wearing-safety-gear-and-high-vi.jpg"
          alt="Professional workwear background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/90 opacity-100" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-full text-sm font-medium text-muted-foreground mb-8">
            <Shield className="h-4 w-4 text-accent" />
            Distribuidor oficial OMBU  
          </div>
          
          <h1 className="font-bold tracking-tight text-foreground mb-6">
            <div className="text-3xl sm:text-4xl lg:text-5xl text-balance mb-2 font-medium">
              Seguridad, calidad y confianza
            </div>
            <div className="text-5xl sm:text-6xl text-balance lg:text-5xl">
              Al servicio de quienes trabajan.
            </div>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            {"Desde obras de construcción hasta instalaciones de manufactura, equipamos tu equipo con indumentaria y elementos de proteccion duraderos y certificados."}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="text-base px-8 h-12">
              Descargar Catalogo  
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 h-12">
              Tienda Online 
            </Button>
          </div>

        </div>
      </div>
    </section>
  )
}
