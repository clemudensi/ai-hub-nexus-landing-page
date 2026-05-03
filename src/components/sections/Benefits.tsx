import { motion } from 'framer-motion'
import { Section } from '@/components/ui'
import { useInView } from '@/hooks/useInView'
import { benefits } from '@/data/content'
import { useTranslation } from 'react-i18next'

export function Benefits() {
  const { ref, isInView } = useInView(0.1)
  const { t } = useTranslation()

  return (
    <Section id="benefits" alternate>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-primary font-medium text-sm uppercase tracking-wider">{t('benefits.label')}</span>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
          {t('benefits.title')}
        </h2>
        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
          {t('benefits.description')}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit, index) => (
          <motion.div
            key={benefit.labelKey}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-200 text-center"
          >
            <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">
              {benefit.stat}
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              {t(`benefitTitles.${benefit.labelKey}`)}
            </h3>
            <p className="text-sm text-slate-600">
              {t(benefit.descriptionKey)}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}