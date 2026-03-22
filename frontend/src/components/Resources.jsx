import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiFolder, FiExternalLink, FiFileText, FiVideo, FiImage, FiArchive } from 'react-icons/fi'
import { RiWhatsappFill } from 'react-icons/ri'

const resourceTypes = [
  { icon: FiFileText, label: 'Notes & PDFs', count: '200+', color: '#4ade80' },
  { icon: FiVideo, label: 'Video Links', count: '80+', color: '#34d399' },
  { icon: FiImage, label: 'Mind Maps', count: '50+', color: '#6ee7b7' },
  { icon: FiArchive, label: 'Question Banks', count: '150+', color: '#a7f3d0' },
]

export default function Resources() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })
  const driveLink = import.meta.env.VITE_DRIVE_LINK || '#'
  const waLink = import.meta.env.VITE_WHATSAPP_LINK || '#'

  return (
    <section id="resources" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 glass border"
              style={{ borderColor: 'rgba(34,197,94,0.2)', color: '#86efac' }}
            >
              ✦ Resources Hub
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold mb-5 leading-tight"
            >
              All your study files,{' '}
              <span className="gradient-text">one click away</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg font-light mb-8 leading-relaxed"
              style={{ color: 'var(--color-muted)' }}
            >
              Our Google Drive library is meticulously organized with the latest study materials, 
              previous year papers, and revision notes. Updated regularly by our expert community.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <motion.a
                href={driveLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(34,197,94,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-base bg-green-500 text-white hover:bg-green-400 transition-all shadow-xl"
              >
                <FiFolder size={20} />
                Access Drive Files
                <FiExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.a>

              <motion.a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-base glass border hover:border-green-500/40 transition-all"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-muted)' }}
              >
                <RiWhatsappFill size={20} className="text-green-400" />
                Join Community
              </motion.a>
            </motion.div>
          </div>

          {/* Right: resource type grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {resourceTypes.map(({ icon: Icon, label, count, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="glass rounded-2xl p-6 hover:border-green-500/25 transition-all group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background: `${color}22` }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <div className="text-2xl font-extrabold mb-1 gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {count}
                </div>
                <div className="text-sm font-medium" style={{ color: 'var(--color-muted)' }}>
                  {label}
                </div>
              </motion.div>
            ))}

            {/* Big banner card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="col-span-2 glass rounded-2xl p-6 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.12), rgba(20,184,166,0.08))' }}
            >
              <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-green-500/5 blur-2xl" />
              <p className="text-sm font-medium mb-1" style={{ color: '#86efac' }}>🎯 Regularly Updated</p>
              <p className="text-base font-semibold" style={{ color: 'var(--color-text)' }}>
                New resources added every week. Join to never miss an update.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
