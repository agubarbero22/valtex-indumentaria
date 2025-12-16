import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export function Location() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">{"Contactanos"}</h2>
            <p className="text-lg text-muted-foreground">
              {"Nos encontramos en General Deheza, un polo empresarial e industrial en constante crecimiento, con actividad productiva consolidada.\nCanales de contacto siempre activos para responder consultas y cotizaciones de forma rápida."}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="relative h-[400px] rounded-lg overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3355.394385684182!2d-63.7920806!3d-32.7552683!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95cdc7acc0e9b101%3A0x5468e31f1d98a10!2sValtex%20Indumentaria!5e0!3m2!1ses!2sar!4v1763707676501!5m2!1ses!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Direccion</h3>
                  <p className="text-muted-foreground">
                    Buenos Aires 185<br />
                    General Deheza (5923)<br />
                    Cordoba
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Telefonos</h3>
                  <p className="text-muted-foreground">
                    +54 9 358 5137823 | +54 9 358 4900901        
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <p className="text-muted-foreground">
                    valtex.ventas@gmail.com | valtexindumentaria@gmail.com   
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Horarios</h3>
                  <p className="text-muted-foreground">
                    Lunes - Viernes: 8:00 a 12:30 | 15:30 a 19:30<br />
                    Sabados: 9:00 a 12:00<br />
                    
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
