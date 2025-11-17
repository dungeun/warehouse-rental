import { Badge } from '@/components/ui/badge'

interface PageHeroProps {
  badge?: string
  title: string
  subtitle: string
  gradient?: boolean
}

export function PageHero({ badge, title, subtitle, gradient = true }: PageHeroProps) {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        {badge && (
          <Badge className="mb-6 text-sm px-6 py-2 bg-primary hover:bg-primary/90 text-white border-0">
            {badge}
          </Badge>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
