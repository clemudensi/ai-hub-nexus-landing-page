import { motion } from 'framer-motion'
import { Brain, Layers, BarChart, Bot, Shield, GraduationCap } from 'lucide-react'
import { Card, Section } from '@/components/ui'
import { useInView } from '@/hooks/useInView'
import { services } from '@/data/content'

const iconMap: Record<string, typeof Brain> = {
  Brain,
  Layers,
  BarChart,
  Bot,
  Shield,
  GraduationCap,
}

export function Services() {
  const { ref, isInView } = useInView(0.1)

  return (
    <Section id="services">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">
          Comprehensive AI Solutions
        </h2>
        <p className="text-text-secondary mt-4 max-w-2xl mx-auto">
          From strategy to implementation, we provide end-to-end AI consulting services tailored to your business needs.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const IconComponent = iconMap[service.icon]
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  {IconComponent && <IconComponent className="w-6 h-6 text-primary" />}
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {service.title}
                </h3>
                <p className="text-text-secondary">
                  {service.description}
                </p>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
