import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  className?: string
  centered?: boolean
  light?: boolean
}

export default function SectionHeading({ title, subtitle, className, centered = false, light = false }: SectionHeadingProps) {
  return (
    <div className={cn('mb-10', centered && 'text-center', className)}>
      <h2 className={cn('font-heading text-3xl md:text-4xl font-semibold leading-tight', light ? 'text-white' : 'text-secondary')}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn('mt-3 text-lg leading-relaxed', light ? 'text-white/80' : 'text-neutral-600')}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
