import { cn } from '@/utils/helpers'
import { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  alternate?: boolean
}

export function Section({ children, className, id, alternate }: SectionProps) {
  return (
    <section 
      id={id} 
      className={cn('py-16 md:py-24 px-6', alternate ? 'bg-slate-50' : 'bg-white', className)}
    >
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  )
}
