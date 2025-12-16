import { Button } from '@/components/ui/button'
import { Instagram } from 'lucide-react'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <img 
              src="/images/design-mode/LOGO-01.png" 
              alt="Company Logo" 
              className="object-contain h-32 w-72"
            />
            
          </div>
          
          <nav className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-6">
            <Button variant="ghost" className="text-base font-medium">
              Productos
            </Button>
            <Button variant="ghost" className="text-base font-medium">
              Nosotros
            </Button>
            <Button variant="ghost" className="text-base font-medium">
              Informacion
            </Button>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button className="text-base font-medium px-6">
              {"Contacto"}
            </Button>
            <Button className="text-base font-medium px-6">
              Tienda
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
