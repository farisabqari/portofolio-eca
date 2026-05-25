import { motion } from 'framer-motion'
import { Users, ChevronRight } from 'lucide-react'

const orgs = [
  {
    title: 'Youthpreneur FEB UMY',
    division: 'Public Relations Division',
    items: [
      'Public communication strategy',
      'Public image management',
      'Feedback monitoring',
    ],
  },
  {
    title: 'Youthpreneur FEB UMY',
    division: 'MNC Division',
    items: [
      'Social media content management',
      'Internal communication',
      'Digital platform management',
    ],
  },
]

export default function Organization() {
  return (
    <section id="organization" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Organizational Experience</h2>
        <p className="section-subtitle mb-12">Extracurricular involvement</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {orgs.map((org, i) => (
          <motion.div
            key={org.division}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="premium-card group hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
              <Users className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-heading font-bold text-primary mb-1">{org.title}</h3>
            <p className="text-sm font-body text-secondary mb-4">{org.division}</p>
            <ul className="space-y-2">
              {org.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-secondary/80 font-body">
                  <ChevronRight className="w-4 h-4 mt-0.5 text-primary shrink-0" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
