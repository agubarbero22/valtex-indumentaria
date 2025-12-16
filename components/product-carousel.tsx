'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// TO CHANGE IMAGES: Simply replace the image path in the "image" field below
// You can use your own image URLs or file paths from the /public folder
const products = [
  {
    id: 1,
    title: "Indumentaria OMBU",
    description: "Con mas de 80 años en el mercado, OMBU es sinonimo de calidad y confianza.",
    image: "/high-visibility-safety-vest-yellow-reflective.jpg" // Change this path to use a different image
  },
  {
    id: 2,
    title: "Botin Frances OMBU",
    description: "El icónico modelo Francés de OMBU combina un robusto cuero flor con una suela de PU bi-densidad inyectada.",
    image: "/steel-toe-work-boots-leather-industrial.jpg" // Change this path to use a different image
  },
  {
    id: 3,
    title: "Zapatilla Krypton OMBU",
    description: "Con su diseño ergonómico y suela de alta absorción, la Krypton de OMBU redefine el confort laboral, día tras día. ",
    image: "/heavy-duty-work-gloves-cut-resistant.jpg" // Change this path to use a different image
  },
  {
    id: 4,
    title: "Indumentaria A/L",
    description: "Diseño, comfort e identidad. Hecho para dejar huella.",
    image: "/white-safety-hard-hat-construction.jpg" // Change this path to use a different image
  },
  {
    id: 5,
    title: "Calzado CAS",
    description: "Resistente y Funcional. Una alternativa de primera calidad, bajo el cumplimiento de todas las normas.",
    image: "/flame-resistant-coveralls-industrial-workwear.jpg" // Change this path to use a different image
  },
  {
    id: 6,
    title: "EPP",
    description: "Amplia variedad en elementos de proteccion personal, acompañando cada necesidad.",
    image: "/clear-safety-goggles-eye-protection.jpg" // Change this path to use a different image
  },
  {
    id: 7,
    title: "Campera Trucker",
    description: "Construida para los ambientes más exigentes. El tejido duradero y la confección robusta son la defensa perfecta contra el trabajo duro.",
    image: "/cargo-work-pants-utility-pockets-industrial.jpg" // Change this path to use a different image
  },
  {
    id: 8,
    title: "Campera Softshell",
    description: "La Softshell combina un diseño moderno y aerodinámico con la funcionalidad técnica. Perfecta para el trabajo y el tiempo libre.",
    image: "/leather-welding-jacket-protective-industrial.jpg" // Change this path to use a different image
  },
  {
    id: 9,
    title: "Mamelucos",
    description: "Representa la preparación total. La prenda que simplifica la seguridad, ofreciendo resistencia duradera y funcionalidad de pies a cabeza.",
    image: "/reflective-rain-jacket-waterproof-high-visibility.jpg" // Change this path to use a different image
  },
  {
    id: 10,
    title: "Chaleco Reflectivo",
    description: "El elemento de seguridad fundamental, te hace visible en cada ambiente, de día y de noche.",
    image: "/respirator-mask-industrial-safety-equipment.jpg" // Change this path to use a different image
  },
]

export function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 3

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerView >= products.length ? 0 : prev + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, products.length - itemsPerView) : prev - 1
    )
  }

  const visibleProducts = products.slice(currentIndex, currentIndex + itemsPerView)

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">
            Productos Destacados   
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ¡Descarga nuestro catalogo para ver el listado completo de articulos!      
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square relative bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {product.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 h-12 w-12 rounded-full bg-background shadow-lg"
            onClick={prevSlide}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 h-12 w-12 rounded-full bg-background shadow-lg"
            onClick={nextSlide}
            disabled={currentIndex + itemsPerView >= products.length}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: Math.ceil(products.length / itemsPerView) }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx * itemsPerView)}
              className={`h-2 rounded-full transition-all ${
                Math.floor(currentIndex / itemsPerView) === idx
                  ? 'w-8 bg-primary'
                  : 'w-2 bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
