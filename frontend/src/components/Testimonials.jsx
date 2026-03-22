import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiStar } from 'react-icons/fi'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Medical Aspirant, NEET 2024',
    text: "StudyHive's resources helped me crack NEET with an 8-month study plan built entirely from their Drive materials. The community support is next-level.",
    stars: 5,
    avatar: 'PS',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Arjun Mehta',
    role: 'Engineering Student, IIT Bombay',
    text: "I was struggling with JEE Advanced prep until I joined this group. The seniors here share actual exam strategies — not just textbook theory.",
    stars: 5,
    avatar: 'AM',
    color: 'from-green-500 to-emerald-600',
  },
  {
    name: 'Sneha Rao',
    role: 'UPSC Aspirant',
    text: "The curated UPSC materials saved me months of research. Current affairs updates come daily to WhatsApp. Absolutely free and incredibly useful.",
    stars: 5,
    avatar: 'SR',
    color: 'from-teal-500 to-green-600',
  },
  {
    name: 'Rohan Gupta',
    role: 'CA Foundation Student',
    text: "Found study partners here who keep me accountable. The group study sessions every Sunday have been a game-changer for my exam prep.",
    stars: 5,
    avatar: 'RG',
    color: 'from-lime-500 to-emerald-600',
  },
  {
    name: 'Ananya Patel',
    role: 'Class 12, PCM Stream',
    text: "Board exam notes, chapter summaries, important questions — everything organized neatly in one Drive folder. I refer to it daily.",
    stars: 5,
    avatar: 'AP',
    color: 'from-emerald-400 to-teal-600',
  },
  {
    name: 'Vikram Singh',
    role: 'SSC CGL Candidate',
    text: "Joining this community was the best decision of my preparation. Daily quizzes, mock tests shared on WhatsApp, and instant doubt resolution.",
    stars: 5,
    avatar: 'VS',
    color: 'from-green-400 to-emerald-700',
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <FiStar key={i} size={14} className="fill-current text-yellow-400" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="testimonials" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(34,197,94,0.04),transparent)]" />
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
            ✦ Success Stories
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold mb-4"
          >
            Loved by <span className="gradient-text">thousands</span> of learners
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg max-w-xl mx-auto font-light"
            style={{ color: 'var(--color-muted)' }}
          >
            Real stories from students who transformed their preparation with StudyHive.
          </motion.p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-6 flex flex-col gap-4 hover:border-green-500/25 transition-all cursor-default"
            >
              <StarRating count={t.stars} />

              <p className="text-sm leading-relaxed flex-1 font-light" style={{ color: 'var(--color-muted)' }}>
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-xs font-bold text-white">{t.avatar}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>{t.name}</div>
                  <div className="text-xs" style={{ color: 'var(--color-muted)' }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
