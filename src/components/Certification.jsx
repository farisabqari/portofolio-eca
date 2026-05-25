import { motion } from 'framer-motion'
import { BadgeCheck } from 'lucide-react'

const certSkills = [
  'Communication',
  'Service',
  'Guidance',
  'Responsibility',
]

export default function Certification() {
  return (
    <section id="certification" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Certification</h2>
        <p className="section-subtitle mb-12">Professional credentials</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="premium-card relative overflow-hidden group hover:-translate-y-1"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-primary/10 transition-all duration-700" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 rounded-full bg-accent/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <BadgeCheck className="w-7 h-7 text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary">
                BNSP Eco Guide Certification
              </h3>
              <p className="text-sm font-body text-secondary">Badan Nasional Sertifikasi Profesi</p>
            </div>
          </div>

          <p className="text-secondary/80 font-body mb-6">
            Professional certification in eco-guiding with demonstrated competencies in
            communication, service delivery, guidance, and responsibility.
          </p>

          <div className="flex flex-wrap gap-2">
            {certSkills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 text-sm font-body bg-primary text-white rounded-xl"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
