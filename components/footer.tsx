import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Image
              src="/images/design-mode/Valtex%20%28Blanco%29-01.png"
              alt="Footer Logo Left"
              width={100}
              height={50}
              className="object-contain mx-0 my-0 py-0 leading-7 tracking-normal"
            />
          </div>

          <p className="text-sm opacity-80">© 2025 Valtex Indumentaria. </p>

          <div className="flex items-center gap-2">
            <Image
              src="/images/design-mode/Icono%20Valtex%20cBlanco%20cSombreado_Mesa%20de%20trabajo%201.png"
              alt="Footer Logo Right"
              width={80}
              height={40}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
