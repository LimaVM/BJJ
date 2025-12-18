import { Instagram, MessageCircle } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-center">
          {/* Logo */}
          <div className="flex justify-center md:justify-start">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20">
              <Image
                src="/images/oliveira.jpg"
                alt="Escola Oliveira Logo"
                fill
                className="object-contain invert brightness-0 dark:invert-0 dark:brightness-100"
              />
            </div>
          </div>

          {/* Info */}
          <div className="text-center space-y-1 sm:space-y-2">
            <h3 className="font-bold text-base sm:text-lg text-foreground">Escola Oliveira de Jiu-Jitsu</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">Prof. Diego Oliveira - Faixa Preta 1º Grau</p>
            <p className="text-xs sm:text-sm text-muted-foreground font-light italic">Jiu-Jitsu para toda família</p>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 sm:gap-4 justify-center md:justify-end">
            <a
              href="https://wa.me/5577981633984"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
            </a>
            <a
              href="https://www.instagram.com/escolaoliveirajjf/"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5 sm:h-6 sm:w-6" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-border text-center text-xs sm:text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Escola Oliveira de Jiu-Jitsu. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
