import { motion } from 'framer-motion'
import { GraduationCap, Calendar } from 'lucide-react'

const skills = [
  'Economic Development',
  'Data Analysis',
  'Data Processing',
  'Administration',
]

export default function Education() {
  return (
    <section id="education" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle mb-12">Academic background</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="premium-card flex flex-col sm:flex-row items-start gap-6 sm:gap-10"
      >
        <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-accent/50 flex items-center justify-center shrink-0">
          <GraduationCap className="w-10 sm:w-12 lg:w-14 h-10 sm:h-12 lg:h-14 text-primary" strokeWidth={1.5} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 text-secondary">
            <Calendar className="w-4 h-4" strokeWidth={1.5} />
            <span className="text-sm font-body uppercase tracking-wider">2019 – 2023</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary">
            Universitas Muhammadiyah Yogyakarta
          </h3>
          <p className="text-secondary font-body font-medium mb-4">Bachelor of Economics</p>
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="px-4 py-1.5 text-sm font-body font-medium text-primary bg-accent/50 rounded-full">
              GPA 3.66
            </span>
            <span className="px-4 py-1.5 text-sm font-body font-medium text-primary bg-accent/50 rounded-full">
              Cumlaude
            </span>
          </div>
          <div>
            <p className="text-sm font-body font-semibold text-primary mb-3">Relevant Skills:</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs font-body bg-primary/5 text-secondary rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
