import { Button } from "@/components/ui/button"
import { MessageCircle, Instagram } from "lucide-react"

export function CtaSection() {
  return (
    <section className="py-16 sm:py-20 md:py-28 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80 opacity-100" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.03),transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance px-4">
            Pronto para começar sua jornada?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 text-pretty leading-relaxed max-w-2xl mx-auto px-4">
            Agende sua aula experimental gratuita e descubra como o Jiu-Jitsu pode transformar sua vida e da sua
            família.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center pt-6 sm:pt-8 px-4">
            <Button
              size="lg"
              className="w-full sm:w-auto text-base md:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              asChild
            >
              <a href="https://wa.me/5577981633984" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Falar no WhatsApp
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base md:text-lg px-6 sm:px-8 py-5 sm:py-6 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              asChild
            >
              <a href="https://www.instagram.com/escolaoliveirajjf/" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-2 h-5 w-5" />
                Seguir no Instagram
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
