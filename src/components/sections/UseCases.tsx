import { motion } from 'framer-motion'
import { Building2, TrendingUp, ShoppingCart, Factory, Truck, Headphones } from 'lucide-react'
import { Section } from '@/components/ui'
import { useInView } from '@/hooks/useInView'
import { useCases } from '@/data/content'
import { useTranslation } from 'react-i18next'

const iconMap: Record<string, typeof Building2> = {
  Healthcare: Building2,
  Finance: TrendingUp,
  Retail: ShoppingCart,
  Manufacturing: Factory,
  Logistics: Truck,
  'Customer Service': Headphones,
}

export function UseCases() {
  const { ref, isInView } = useInView(0.1)
  const { t } = useTranslation()

  return (
    <Section id="use-cases">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-primary font-medium text-sm uppercase tracking-wider">{t('useCases.label')}</span>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
          {t('useCases.title')}
        </h2>
        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
          {t('useCases.description')}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {useCases.map((useCase, index) => {
          const IconComponent = iconMap[useCase.nameKey]
          return (
            <motion.div
              key={useCase.nameKey}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-slate-200 hover:border-primary/50 hover:shadow-md transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-100 transition-colors">
                  {IconComponent && <IconComponent className="w-6 h-6 text-primary" />}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    {t(`useCaseTitles.${useCase.nameKey}`)}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {t(useCase.descriptionKey)}
                  </p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}