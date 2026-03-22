import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiMail, FiHeart } from 'react-icons/fi'
import { RiWhatsappFill, RiInstagramFill, RiTwitterXFill, RiYoutubeFill } from 'react-icons/ri'

const socialLinks = [
  { icon: RiWhatsappFill, href: '#', label: 'WhatsApp', color: '#25D366' },
  { icon: RiInstagramFill, href: '#', label: 'Instagram', color: '#E1306C' },
  { icon: RiTwitterXFill, href: '#', label: 'Twitter', color: '#fff' },
  { icon: RiYoutubeFill, href: '#', label: 'YouTube', color: '#FF0000' },
]

const footerLinks = {
  Community: [
    { label: 'Join WhatsApp', href: '#' },
    { label: 'Drive Resources', href: '#' },
    { label: 'Study Groups', href: '#' },
    { label: 'Daily Updates', href: '#' },
  ],
  Resources: [
    { label: 'Notes & PDFs', href: '#' },
    { label: 'Video Links', href: '#' },
    { label: 'Question Banks', href: '#' },
    { label: 'Mind Maps', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Use', href: '#' },
  ],
}

export default function Footer() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden pt-16 pb-8" style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-40 bg-[radial-gradient(ellipse_80%_100%_at_50%_100%,rgba(34,197,94,0.06),transparent)]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12"
        >
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>S</span>
              </div>
              <span className="text-xl font-bold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>StudyHive</span>
            </div>
            <p className="text-sm leading-relaxed font-light mb-6 max-w-xs" style={{ color: 'var(--color-muted)' }}>
              A free learning community helping students access quality study resources and connect with peers across India.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 glass rounded-xl flex items-center justify-center transition-all hover:border-green-500/30"
                  style={{ color }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>

            {/* Email */}
            <a
              href="mailto:hello@studyhive.app"
              className="inline-flex items-center gap-2 mt-5 text-sm font-light transition-colors hover:text-green-400"
              style={{ color: 'var(--color-muted)' }}
            >
              <FiMail size={14} />
              hello@studyhive.app
            </a>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--color-text)', fontFamily: 'Syne, sans-serif' }}>
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm font-light transition-colors hover:text-green-400"
                      style={{ color: 'var(--color-muted)' }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: '1px solid var(--color-border)' }}
        >
          <p className="text-xs font-light" style={{ color: 'rgba(134,239,172,0.4)' }}>
            © {year} StudyHive. All rights reserved.
          </p>
          <p className="text-xs font-light flex items-center gap-1" style={{ color: 'rgba(134,239,172,0.4)' }}>
            Made with <FiHeart size={11} className="text-red-400 fill-current" /> for students across India
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
