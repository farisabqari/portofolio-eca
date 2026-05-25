import { motion } from 'framer-motion'
import { BarChart3, FolderArchive, Users, PenTool } from 'lucide-react'

const strengths = [
  {
    title: 'Data Analysis',
    description: 'Strong analytical skills with proficiency in STATA, SPSS, and Tableau for data-driven insights.',
    icon: BarChart3,
  },
  {
    title: 'Administrative Management',
    description: 'Experienced in document management, legal document support, and structured administrative systems.',
    icon: FolderArchive,
  },
  {
    title: 'Public Relations',
    description: 'Skilled in public communication strategy, image management, and stakeholder feedback monitoring.',
    icon: Users,
  },
  {
    title: 'Digital Content Management',
    description: 'Proficient in social media content creation, digital platform management, and multimedia tools.',
    icon: PenTool,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Strengths() {
  return (
    <section id="strengths" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Professional Strengths</h2>
        <p className="section-subtitle mb-12">Core competencies</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8"
      >
        {strengths.map((item) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="premium-card group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center text-primary mb-5 group-hover:scale-110 transition-all duration-300">
                <Icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-heading font-bold text-primary mb-2">{item.title}</h3>
              <p className="text-sm font-body text-secondary/80 leading-relaxed">{item.description}</p>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
