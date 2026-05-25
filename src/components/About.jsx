import { motion } from 'framer-motion'
import { GraduationCap, Trophy, Leaf } from 'lucide-react'
import foto from '../assets/photo/foto ellsa.jpeg'

const stats = [
  { value: '3.66', label: 'GPA', icon: GraduationCap },
  { value: 'Cumlaude', label: 'Academic Honor', icon: Trophy },
  { value: 'Eco Guide', label: 'Certified', icon: Leaf },
]

export default function About() {
  return (
    <section id="about" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="premium-card flex flex-col sm:flex-row items-start gap-6 sm:gap-10">
          <div className="w-28 sm:w-32 h-28 sm:h-32 rounded-xl bg-accent/50 flex items-center justify-center shrink-0 overflow-hidden">
            <img src={foto} alt="Ellsa Virdayanti" className="w-full h-full object-cover object-[center_15%]" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-2xl sm:text-[32px] font-heading font-bold text-primary mb-4">
              About Me
            </h3>
            <p className="text-base text-secondary/80 font-body leading-relaxed max-w-prose text-justify">
              Economics graduate with strong analytical, communication, administrative,
              and data management skills. Adaptive, disciplined, detail-oriented, and
              motivated to contribute positively in professional environments.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 sm:mt-10">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
                className="bg-white rounded-2xl px-6 py-8 text-center border border-accent/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mb-3">
                  <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-bold text-primary leading-tight break-words max-w-full">
                  {stat.value}
                </div>
                <div className="text-sm font-body text-secondary/70 mt-2">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
