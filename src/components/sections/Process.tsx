import { motion } from 'framer-motion'
import { Search, Map, Rocket } from 'lucide-react'
import { Section } from '@/components/ui'
import { useInView } from '@/hooks/useInView'
import { process } from '@/data/content'

const iconMap: Record<string, typeof Search> = {
  Search,
  Map,
  Rocket,
}

export function Process() {
  const { ref, isInView } = useInView(0.1)

  return (
    <Section id="process" className="bg-surface/50">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-primary font-medium text-sm uppercase tracking-wider">How It Works</span>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">
          Your Path to AI Success
        </h2>
        <p className="text-text-secondary mt-4 max-w-2xl mx-auto">
          Our proven methodology ensures smooth AI integration with measurable results at every stage.
        </p>
      </motion.div>

      <div className="relative">
        {/* Connecting Line */}
        <div className="hidden lg:block absolute top-16 left-[16.67%] right-[16.67%] h-0.5 bg-surface-light" />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {process.map((step, index) => {
            const IconComponent = iconMap[step.icon]
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-background rounded-2xl p-8 border border-surface-light h-full text-center relative z-10">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mx-auto mb-6">
                    {step.step}
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    {IconComponent && <IconComponent className="w-7 h-7 text-primary" />}
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
