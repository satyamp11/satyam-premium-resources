import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiBookOpen, FiUsers, FiRefreshCw, FiAward, FiMessageCircle, FiDownload } from 'react-icons/fi'

const features = [
  {
    icon: FiBookOpen,
    title: 'Free Study Materials',
    description: 'Access hundreds of curated notes, PDFs, practice papers, and video links — all organized and ready to use.',
    color: 'from-emerald-500 to-green-600',
    glow: 'rgba(34,197,94,0.2)',
  },
  {
    icon: FiUsers,
    title: 'Community Support',
    description: 'Ask questions, share doubts, and get answers from experienced peers and mentors within minutes.',
    color: 'from-teal-500 to-emerald-600',
    glow: 'rgba(20,184,166,0.2)',
  },
  {
    icon: FiRefreshCw,
    title: 'Regular Updates',
    description: 'Stay ahead with fresh content every week — new question banks, exam tips, and study strategies.',
    color: 'from-green-500 to-teal-600',
    glow: 'rgba(74,222,128,0.2)',
  },
  {
    icon: FiAward,
    title: 'Expert Curation',
    description: 'All materials are reviewed by top rankers and educators before being shared with the community.',
    color: 'from-lime-500 to-green-600',
    glow: 'rgba(163,230,53,0.2)',
  },
  {
    icon: FiMessageCircle,
    title: 'Live Discussions',
    description: 'Participate in topic-specific chats, doubt-clearing sessions, and group study initiatives.',
    color: 'from-green-400 to-emerald-600',
    glow: 'rgba(74,222,128,0.2)',
  },
  {
    icon: FiDownload,
    title: 'Offline Access',
    description: 'Download resources directly to your device for studying anytime, even without internet.',
    color: 'from-emerald-400 to-green-700',
    glow: 'rgba(52,211,153,0.2)',
  },
]

function FeatureCard({ feature, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const Icon = feature.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative glass rounded-2xl p-6 hover:border-green-500/30 transition-all duration-300 cursor-default overflow-hidden"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      style={{ boxShadow: `0 4px 30px transparent` }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 8px 40px ${feature.glow}` }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 4px 30px transparent` }}
    >
      {/* Gradient icon bg */}
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={22} className="text-white" />
      </div>

      <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--color-text)' }}>
        {feature.title}
      </h3>
      <p className="text-sm leading-relaxed font-light" style={{ color: 'var(--color-muted)' }}>
        {feature.description}
      </p>

      {/* Subtle corner accent */}
      <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${feature.color} opacity-5 group-hover:opacity-10 transition-opacity blur-xl`} />
    </motion.div>
  )
}

export default function Features() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="features" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(34,197,94,0.05),transparent)]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 glass border"
            style={{ borderColor: 'rgba(34,197,94,0.2)', color: '#86efac' }}
          >
            ✦ Why StudyHive
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight"
          >
            Everything you need to{' '}
            <span className="gradient-text">excel</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg max-w-xl mx-auto font-light"
            style={{ color: 'var(--color-muted)' }}
          >
            A complete learning ecosystem designed for students who are serious about results.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
