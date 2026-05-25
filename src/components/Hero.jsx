import { motion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="section-padding w-full max-w-7xl mx-auto"
      >
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-[32px] max-w-3xl mx-auto p-8 sm:p-12 lg:p-16 text-center shadow-lg border border-accent/30"
        >
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base font-body font-medium text-secondary tracking-widest uppercase mb-4"
          >
            Economics Graduate &amp; Data Analyst
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-heading font-black text-primary leading-[0.9] tracking-tight mb-6"
          >
            ELLSA
            <br />
            VIRDAYANTI
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-secondary/80 font-body max-w-xl mx-auto mb-8 leading-relaxed"
          >
            Economics graduate with strong analytical, communication, administrative,
            and data management skills. Adaptive, disciplined, and motivated to
            contribute positively in professional environments.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a href="#experience" className="btn-primary">
              View Portfolio
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a
              href="https://drive.google.com/file/d/14PtatUwiSwS7jvR8jRb3M3k02BWmDNEf/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download CV
            </a>
            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="block text-secondary/50 hover:text-primary transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.a>
      </motion.div>
    </section>
  )
}
