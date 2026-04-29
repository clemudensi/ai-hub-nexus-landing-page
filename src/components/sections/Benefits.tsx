import { motion } from 'framer-motion'
import { Section } from '@/components/ui'
import { useInView } from '@/hooks/useInView'
import { benefits } from '@/data/content'

export function Benefits() {
  const { ref, isInView } = useInView(0.1)

  return (
    <Section id="benefits" className="bg-surface/50">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-primary font-medium text-sm uppercase tracking-wider">Why AI</span>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">
          Measurable Business Impact
        </h2>
        <p className="text-text-secondary mt-4 max-w-2xl mx-auto">
          Our AI solutions deliver tangible results that directly affect your bottom line.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit, index) => (
          <motion.div
            key={benefit.label}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-background rounded-2xl p-6 lg:p-8 border border-surface-light text-center"
          >
            <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">
              {benefit.stat}
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {benefit.label}
            </h3>
            <p className="text-sm text-text-secondary">
              {benefit.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
