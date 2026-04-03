import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'accent' | 'primary' | 'success' | 'white'
  className?: string
}

export default function Badge({ children, variant = 'accent', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase',
        {
          'bg-accent/20 text-accent': variant === 'accent',
          'bg-primary/10 text-primary': variant === 'primary',
          'bg-success/10 text-success': variant === 'success',
          'bg-white text-primary': variant === 'white',
        },
        className
      )}
    >
      {children}
    </span>
  )
}
