import { useCallback, useEffect, useRef, useState } from 'react'
import { HashRouter, Route, Routes, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Lenis from 'lenis'
import { Nav, MobileBar } from './components/Layout'
import Footer from './components/footer'
import Intro from './components/Intro'
import { ease } from './components/ui'
import Home from './pages/Home'
import About from './pages/About'
import { Departments, Department } from './pages/Departments'
import Doctors from './pages/Doctors'
import Facilities from './pages/Facilities'
import Patients from './pages/Patients'
import Contact from './pages/Contact'

function Site() {
  const location = useLocation()
  const lenis = useRef(null)
  const [first] = useState(location.pathname) // the intro covers the first page, so no curtain there
  const moved = useRef(false)
  if (location.pathname !== first) moved.current = true
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis.current = new Lenis({ autoRaf: true, lerp: 0.09 })
    return () => { lenis.current.destroy(); lenis.current = null }
  }, [])
  const toTop = () => { lenis.current?.scrollTo(0, { immediate: true, force: true }); scrollTo(0, 0) }
  return (
    <>
      <Nav />
      <MobileBar />
      <AnimatePresence mode="wait" onExitComplete={toTop}>
        <motion.div key={location.pathname}>
          {/* liquid curtain between pages */}
          {moved.current && <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] bg-brand"
            initial={{ clipPath: 'ellipse(150% 150% at 50% 50%)' }}
            animate={{ clipPath: 'ellipse(120% 0% at 50% 0%)', transition: { duration: 0.9, ease } }}
            exit={{ clipPath: ['ellipse(120% 0% at 50% 100%)', 'ellipse(150% 150% at 50% 50%)'], transition: { duration: 0.6, ease } }} />}
          <main>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/departments" element={<Departments />} />
              <Route path="/departments/:slug" element={<Department />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/facilities" element={<Facilities />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  const [intro, setIntro] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const done = useCallback(() => setIntro(false), [])
  return (
    <MotionConfig reducedMotion="user">
      {/* the page mounts as the intro lifts, so its entrance animations are seen */}
      <AnimatePresence>{intro && <Intro key="intro" onDone={done} />}</AnimatePresence>
      {!intro && <HashRouter><Site /></HashRouter>}
    </MotionConfig>
  )
}
