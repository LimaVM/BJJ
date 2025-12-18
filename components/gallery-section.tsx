import Image from "next/image"

const images = [
  {
    src: "/images/prof1.jpg",
    alt: "Professor e alunos da Escola Oliveira",
  },
  {
    src: "/images/prof2.jpg",
    alt: "Aula de Jiu-Jitsu para crianças",
  },
  {
    src: "/images/prof3.jpg",
    alt: "Treino de técnicas de Jiu-Jitsu",
  },
]

export function GallerySection() {
  return (
    <section className="py-16 sm:py-20 md:py-24 lg:py-36 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 md:mb-20 space-y-4 sm:space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tighter text-balance text-foreground px-4">
            Nossa Academia
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground text-pretty leading-relaxed px-4">
            Conheça nosso espaço e veja nossos alunos em ação.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-3xl group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl sm:rounded-3xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
