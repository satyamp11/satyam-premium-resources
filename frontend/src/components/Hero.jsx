import { motion } from 'framer-motion'
import { FiArrowRight, FiUsers, FiBookOpen, FiZap } from 'react-icons/fi'
import { RiWhatsappFill } from 'react-icons/ri'

const floatVariants = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
  },
}

const statsData = [
  { icon: FiUsers, value: '10K+', label: 'Members' },
  { icon: FiBookOpen, value: '500+', label: 'Resources' },
  { icon: FiZap, value: '24/7', label: 'Support' },
]

export default function Hero() {
  const waLink = import.meta.env.VITE_WHATSAPP_LINK || '#'

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial gradient center glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(34,197,94,0.12),transparent)]" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(34,197,94,1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Floating orbs */}
        <motion.div
          variants={floatVariants} initial="initial" animate="animate"
          className="absolute top-1/4 left-[10%] w-64 h-64 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #22c55e, transparent)' }}
        />
        <motion.div
          variants={floatVariants} initial="initial" animate="animate"
          style={{ background: 'radial-gradient(circle, #16a34a, transparent)', animationDelay: '2s' }}
          className="absolute bottom-1/4 right-[10%] w-96 h-96 rounded-full opacity-10 blur-3xl"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8 glass border"
          style={{ borderColor: 'rgba(34,197,94,0.3)', color: '#86efac' }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          🎓 Free Community • 10,000+ Active Learners
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] mb-6 tracking-tight"
        >
          <span style={{ color: 'var(--color-text)' }}>Learn Together,</span>
          <br />
          <span className="gradient-text glow-text">Grow Together</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed font-light"
          style={{ color: 'var(--color-muted)' }}
        >
          Join our free WhatsApp community for curated study materials,
          expert guidance, and a network of passionate learners — all in one place.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <motion.a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(37,211,102,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white shadow-2xl transition-all"
            style={{ background: 'linear-gradient(135deg, #25D366, #22c55e)' }}
          >
            <RiWhatsappFill size={24} />
            Join WhatsApp Group
            <FiArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#resources')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg glass border hover:border-green-500/40 transition-all"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-muted)' }}
          >
            Explore Resources
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="grid grid-cols-3 gap-4 max-w-lg mx-auto"
        >
          {statsData.map(({ icon: Icon, value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="glass rounded-2xl p-4 flex flex-col items-center gap-1 hover:border-green-500/30 transition-all group cursor-default"
            >
              <Icon size={20} className="text-green-400 group-hover:scale-110 transition-transform" />
              <div className="text-2xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>{value}</div>
              <div className="text-xs font-medium" style={{ color: 'var(--color-muted)' }}>{label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1.5 cursor-pointer"
            style={{ borderColor: 'rgba(34,197,94,0.3)' }}
            onClick={() => document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <div className="w-1 h-2 rounded-full bg-green-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
