import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { Section } from '@/components/ui'
import { useInView } from '@/hooks/useInView'
import { testimonials } from '@/data/content'

export function Testimonials() {
  const { ref, isInView } = useInView(0.1)

  return (
    <Section id="testimonials">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-primary font-medium text-sm uppercase tracking-wider">Testimonials</span>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">
          Success Stories
        </h2>
        <p className="text-text-secondary mt-4 max-w-2xl mx-auto">
          Hear from businesses that have transformed with our AI solutions.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.author}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-surface rounded-2xl p-6 lg:p-8 border border-surface-light flex flex-col"
          >
            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-text-primary mb-6 flex-grow">
              "{testimonial.quote}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-surface-light">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="font-medium text-text-primary text-sm">
                  {testimonial.author}
                </p>
                <p className="text-text-secondary text-xs">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
