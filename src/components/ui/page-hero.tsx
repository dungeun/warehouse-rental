import { Badge } from '@/components/ui/badge'

interface PageHeroProps {
  badge?: string
  title: string
  subtitle: string
  gradient?: boolean
}

export function PageHero({ badge, title, subtitle, gradient = true }: PageHeroProps) {
  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
        {badge && (
          <Badge className="mb-4 text-sm px-4 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary border-0">
            {badge}
          </Badge>
        )}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-gray-900">
          {title}
        </h1>
        <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
