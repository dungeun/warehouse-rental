import { Badge } from '@/components/ui/badge'

interface PageHeroProps {
  badge?: string
  title: string
  subtitle: string
  gradient?: boolean
}

export function PageHero({ badge, title, subtitle, gradient = true }: PageHeroProps) {
  return (
    <section
      className={`relative min-h-[400px] flex items-center justify-center ${
        gradient
          ? 'bg-gradient-to-br from-primary/10 via-background to-primary/5'
          : 'bg-muted/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {badge && (
          <Badge variant="outline" className="mb-4 text-sm">
            {badge}
          </Badge>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
