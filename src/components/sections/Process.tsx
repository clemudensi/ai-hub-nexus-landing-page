import { motion } from 'framer-motion'
import { Search, Map, Rocket } from 'lucide-react'
import { Section } from '@/components/ui'
import { useInView } from '@/hooks/useInView'
import { process } from '@/data/content'
import { useTranslation } from 'react-i18next'

const iconMap: Record<string, typeof Search> = {
  Search,
  Map,
  Rocket,
}

export function Process() {
  const { ref, isInView } = useInView(0.1)
  const { t } = useTranslation()

  return (
    <Section id="process" alternate>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-primary font-medium text-sm uppercase tracking-wider">{t('process.label')}</span>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
          {t('process.title')}
        </h2>
        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
          {t('process.description')}
        </p>
      </motion.div>

      <div className="relative">
        {/* Connecting Line */}
        <div className="hidden lg:block absolute top-16 left-[16.67%] right-[16.67%] h-0.5 bg-slate-200" />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {process.map((step, index) => {
            const IconComponent = iconMap[step.icon]
            return (
              <motion.div
                key={step.titleKey}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 border border-slate-200 h-full text-center relative z-10">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mx-auto mb-6">
                    {step.step}
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mx-auto mb-4">
                    {IconComponent && <IconComponent className="w-7 h-7 text-primary" />}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {t(`processTitles.${step.titleKey}`)}
                  </h3>
                  <p className="text-slate-600">
                    {t(step.descriptionKey)}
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