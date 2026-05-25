import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'

const LinkedInIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const contactInfo = [
  {
    label: 'Email',
    value: 'ellsaavirdayanti1210@gmail.com',
    href: 'mailto:ellsaavirdayanti1210@gmail.com',
    icon: Mail,
  },
  {
    label: 'Phone',
    value: '+6285722636724',
    href: 'https://wa.me/6285722636724',
    icon: Phone,
  },
  {
    label: 'Location',
    value: 'Yogyakarta, Indonesia',
    href: '#',
    icon: MapPin,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ellsa-virdayanti',
    href: 'https://www.linkedin.com/in/ellsa-virdayanti-a58363343',
    icon: LinkedInIcon,
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailto = `mailto:ellsaavirdayanti1210@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`
    window.open(mailto)
    setSent(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="relative section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle mb-12">Get in touch</p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 sm:mb-12">
        {contactInfo.map((info, i) => {
          const Icon = info.icon
          const isLink = info.href !== '#'
          const sharedClasses = "bg-white rounded-2xl p-5 text-center border border-accent/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-3"

          if (!isLink) {
            return (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
                className={sharedClasses}
              >
                <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs font-body text-secondary">{info.label}</p>
                  <p className="text-sm font-body font-medium text-primary break-words">{info.value}</p>
                </div>
              </motion.div>
            )
          }

          return (
            <motion.a
              key={info.label}
              href={info.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              className={sharedClasses}
            >
              <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs font-body text-secondary">{info.label}</p>
                <p className="text-sm font-body font-medium text-primary break-words">{info.value}</p>
              </div>
            </motion.a>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <form onSubmit={handleSubmit} className="premium-card space-y-5 max-w-2xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-body font-medium text-primary mb-1.5">Name</label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-white/30 border border-accent/50 rounded-xl text-primary placeholder-secondary/40 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-body font-medium text-primary mb-1.5">Email</label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/30 border border-accent/50 rounded-xl text-primary placeholder-secondary/40 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all"
                placeholder="your@email.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-body font-medium text-primary mb-1.5">Message</label>
            <textarea
              id="message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 bg-white/30 border border-accent/50 rounded-xl text-primary placeholder-secondary/40 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all resize-none"
              placeholder="Your message..."
            />
          </div>
          <button type="submit" className="btn-primary w-full justify-center">
            {sent ? 'Message Sent!' : 'Send Message'}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </motion.div>
    </section>
  )
}
