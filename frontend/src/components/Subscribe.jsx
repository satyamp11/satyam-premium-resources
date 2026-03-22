import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiMail, FiArrowRight, FiCheck } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function Subscribe() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address')
      return
    }

    setLoading(true)
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
      const res = await fetch(`${apiUrl}/api/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        setSuccess(true)
        setEmail('')
        toast.success('🎉 You\'re in! Check your inbox for a welcome message.')
      } else {
        toast.error(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      toast.error('Could not connect to server. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="subscribe" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative glass rounded-3xl p-10 sm:p-14 text-center overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(20,184,166,0.05))' }}
        >
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-40 bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(34,197,94,0.12),transparent)]" />
          </div>

          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-lg"
            style={{ boxShadow: '0 0 30px rgba(34,197,94,0.35)' }}
          >
            <FiMail size={24} className="text-white" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25 }}
            className="text-3xl sm:text-4xl font-extrabold mb-3"
          >
            Stay in the <span className="gradient-text">loop</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-base mb-8 font-light"
            style={{ color: 'var(--color-muted)' }}
          >
            Subscribe to get early access to new resources, exam updates, and community highlights.
          </motion.p>

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold"
              style={{ background: 'rgba(34,197,94,0.15)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.3)' }}
            >
              <FiCheck size={20} />
              You're subscribed! Welcome to the hive 🐝
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 }}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="relative flex-1">
                <FiMail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500/60" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm glass border focus:outline-none focus:border-green-500/50 transition-colors font-light"
                  style={{
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    background: 'rgba(255,255,255,0.03)',
                  }}
                  disabled={loading}
                />
              </div>
              <motion.button
                type="submit"
                disabled={loading || !email}
                whileHover={{ scale: loading ? 1 : 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-green-500 text-white hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-green-500/25 whitespace-nowrap"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Subscribe <FiArrowRight size={16} /></>
                )}
              </motion.button>
            </motion.form>
          )}

          <p className="text-xs mt-4 font-light" style={{ color: 'rgba(134,239,172,0.5)' }}>
            No spam. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
