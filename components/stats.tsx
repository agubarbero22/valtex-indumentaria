export function Stats() {
  const stats = [
    {
      value: "+400",
      label: "Empresas",
      company: "Nos eligen cada año"
    },
    {
      value: "+8.000",
      label: "Entregas realizadas",
      company: "En tiempo y forma"
    },
    {
      value: "+20.000",
      label: "Estampas impresas",
      company: "Porque tu marca importa"
    },
    {
      value: "20 Años",
      label: "De experiencia",
      company: "Generando confianza"
    }
  ]

  return (
    <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-base font-semibold mb-1 opacity-90">{stat.label}</div>
              <div className="text-sm opacity-70">{stat.company}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
