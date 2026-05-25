import { motion } from 'framer-motion'
import { Briefcase, Calendar, Check } from 'lucide-react'

const experiences = [
  {
    company: 'Dinas Koperasi Usaha Kecil Menengah Perindustrian dan Perdagangan Kabupaten Bantul',
    role: 'Administrative Intern',
    period: 'Nov 2023 - Dec 2023',
    highlights: [
      'Structured recap system',
      'Faster validation process',
      '90% data accuracy',
      'Administrative document management',
      'Legal document support',
    ],
  },
]

export default function WorkExperience() {
  return (
    <section id="experience" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Work Experience</h2>
        <p className="section-subtitle mb-12">Professional background</p>
      </motion.div>

      <div className="space-y-8">
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="premium-card flex flex-col sm:flex-row items-start gap-6 sm:gap-10"
          >
            <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-accent/50 flex items-center justify-center shrink-0">
              <Briefcase className="w-10 sm:w-12 lg:w-14 h-10 sm:h-12 lg:h-14 text-primary" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2 text-secondary">
                <Calendar className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-sm font-body uppercase tracking-wider">{exp.period}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary break-words">
                {exp.company}
              </h3>
              <p className="text-secondary font-body font-medium mb-4">{exp.role}</p>
              <ul className="space-y-2">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-secondary/80 font-body">
                    <Check className="w-5 h-5 mt-0.5 text-primary shrink-0" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
