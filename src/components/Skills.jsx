import { motion } from 'framer-motion'
import {
  FileSpreadsheet, Table2, Presentation, Palette, Image, Video,
  BarChart3, Share2, MessageSquare, Users, RefreshCw,
  Lightbulb, BrainCircuit, Target,
} from 'lucide-react'

const skills = [
  { name: 'Microsoft Office', icon: FileSpreadsheet },
  { name: 'Excel', icon: Table2 },
  { name: 'PowerPoint', icon: Presentation },
  { name: 'Canva', icon: Palette },
  { name: 'Photoshop', icon: Image },
  { name: 'CapCut', icon: Video },
  { name: 'STATA', icon: BarChart3 },
  { name: 'SPSS', icon: BarChart3 },
  { name: 'Tableau', icon: BarChart3 },
  { name: 'Social Media Management', icon: Share2 },
  { name: 'Communication', icon: MessageSquare },
  { name: 'Teamwork', icon: Users },
  { name: 'Adaptability', icon: RefreshCw },
  { name: 'Problem Solving', icon: Lightbulb },
  { name: 'Analytical Thinking', icon: BrainCircuit },
  { name: 'Discipline', icon: Target },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle mb-12">Tools &amp; expertise</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {skills.map((skill) => {
          const Icon = skill.icon
          return (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="bg-white rounded-xl px-4 py-3 border border-accent/30 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-full bg-accent/50 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-primary" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-body font-medium text-primary">{skill.name}</span>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
