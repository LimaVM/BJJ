import { Card } from "@/components/ui/card"
import { Heart, Users, TrendingUp, Shield, Smile, Zap } from "lucide-react"

const benefits = [
  {
    icon: Heart,
    title: "Saúde e Bem-estar",
    description: "Melhore sua saúde física e mental através de treinos completos que trabalham corpo e mente.",
  },
  {
    icon: Users,
    title: "Ambiente Familiar",
    description: "Faça parte de uma comunidade acolhedora onde todos são bem-vindos, independente da idade.",
  },
  {
    icon: TrendingUp,
    title: "Desenvolvimento Pessoal",
    description: "Supere seus limites, desenvolva disciplina e alcance novos patamares na sua jornada.",
  },
  {
    icon: Shield,
    title: "Defesa Pessoal",
    description: "Aprenda técnicas eficazes de defesa pessoal que podem ser aplicadas em situações reais.",
  },
  {
    icon: Smile,
    title: "Confiança e Autoestima",
    description: "Construa autoconfiança e autoestima através de conquistas progressivas no tatame.",
  },
  {
    icon: Zap,
    title: "Energia e Vitalidade",
    description: "Ganhe mais energia, disposição e qualidade de vida com treinos regulares.",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-16 sm:py-20 md:py-24 lg:py-36 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 md:mb-20 space-y-4 sm:space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tighter text-balance text-foreground px-4">
            Por que treinar Jiu-Jitsu?
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground text-pretty leading-relaxed px-4">
            Descubra os benefícios que o Jiu-Jitsu pode trazer para sua vida e da sua família.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="p-6 sm:p-8 md:p-10 hover:shadow-2xl transition-all duration-500 border-border/50 bg-card hover:scale-105 hover:-translate-y-2 group"
            >
              <div className="space-y-4 sm:space-y-5">
                <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 group-hover:scale-110">
                  <benefit.icon className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-card-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">{benefit.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
