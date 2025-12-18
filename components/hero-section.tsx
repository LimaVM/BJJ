import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MessageCircle, Instagram } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/prof1.jpg"
          alt="Escola Oliveira de Jiu-Jitsu"
          fill
          className="object-cover opacity-30 scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-background/30 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 animate-fade-in-up">
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 drop-shadow-2xl rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse-slow" />
              <Image
                src="/images/oliveira.jpg"
                alt="Escola Oliveira Logo"
                fill
                className="object-contain relative z-10 dark:invert"
                priority
              />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl font-bold tracking-tighter text-balance text-foreground drop-shadow-sm px-4">
            Escola Oliveira
            <br />
            <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground/80 bg-clip-text text-transparent">
              de Jiu-Jitsu
            </span>
          </h1>

          <div className="flex flex-col items-center gap-2 sm:gap-3 pt-4 sm:pt-6">
            <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
            <p className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground tracking-wide px-4">
              Prof. Diego Oliveira
            </p>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground tracking-wider uppercase font-medium px-4">
              Faixa Preta 1º Grau
            </p>
            <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>

          {/* Slogan */}
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-light text-balance pt-4 sm:pt-6 tracking-tight px-4">
            Jiu-Jitsu para toda família
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty px-4">
            Transforme sua vida através do Jiu-Jitsu. Oferecemos aulas para crianças e adultos em um ambiente acolhedor
            e profissional.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-stretch sm:items-center pt-8 sm:pt-10 px-4">
            <Button
              size="lg"
              className="w-full sm:w-auto text-base md:text-lg px-8 sm:px-10 py-6 sm:py-7 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              asChild
            >
              <a href="https://wa.me/5577981633984" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Agendar Aula Experimental
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base md:text-lg px-8 sm:px-10 py-6 sm:py-7 border-2 bg-transparent hover:bg-secondary/50 transition-all duration-300 hover:scale-105"
              asChild
            >
              <a href="https://www.instagram.com/escolaoliveirajjf/" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-2 h-5 w-5" />
                Siga no Instagram
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 animate-bounce-slow"></div>
    </section>
  )
}
