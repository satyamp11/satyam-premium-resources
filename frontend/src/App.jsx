import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Resources from './components/Resources'
import Testimonials from './components/Testimonials'
import Subscribe from './components/Subscribe'
import Footer from './components/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300"
        style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#111811',
              color: '#f0fdf4',
              border: '1px solid rgba(34,197,94,0.2)',
              fontFamily: 'Outfit, sans-serif',
            },
            success: { iconTheme: { primary: '#22c55e', secondary: '#111811' } },
            error: { iconTheme: { primary: '#f87171', secondary: '#111811' } },
          }}
        />
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Resources />
          <Testimonials />
          <Subscribe />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
