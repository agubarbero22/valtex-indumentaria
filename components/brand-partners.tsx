export function BrandPartners() {
  const brands = [
    { name: 'Carhartt', logo: '/carhartt-logo.jpg' },
    { name: 'Dickies', logo: '/dickies-logo.jpg' },
    { name: '3M', logo: '/generic-geometric-logo.png' },
    { name: 'DeWalt', logo: '/dewalt-logo.jpg' },
    { name: 'Timberland PRO', logo: '/timberland-pro-logo.jpg' },
    { name: 'Red Wing', logo: '/red-wing-shoes-logo.jpg' },
  ]

  return (
    <section className="py-12 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8 uppercase tracking-wider">
          DISTRIBUIDOR AUTORIZADO 
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {brands.map((brand) => (
            <div key={brand.name} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <img 
                src={brand.logo || "/placeholder.svg"} 
                alt={brand.name}
                className="h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
