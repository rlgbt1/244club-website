import { Routes, Route, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Seo from './components/Seo'

const HomePage = lazy(() => import('./pages/HomePage'))
const FutureLeadersPage = lazy(() => import('./pages/FutureLeadersPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const EventsPage = lazy(() => import('./pages/EventsPage'))
const JoinPage = lazy(() => import('./pages/JoinPage'))
const MindsInActionPage = lazy(() => import('./pages/MindsInActionPage'))

const ArticlePage = lazy(() => import('./pages/ArticlePage'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    const scroll = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (!el) return false
      el.scrollIntoView({ block: 'start' })
      return true
    }
    if (scroll()) return
    const observer = new MutationObserver(() => { if (scroll()) observer.disconnect() })
    observer.observe(document.body, { childList: true, subtree: true })
    const timeout = window.setTimeout(() => observer.disconnect(), 5000)
    return () => { observer.disconnect(); window.clearTimeout(timeout) }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <LanguageProvider>
      <Seo />
      <ScrollToTop />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: "100vh" }} />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/future-leaders" element={<FutureLeadersPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/join" element={<JoinPage />} />
            <Route path="/minds-in-action" element={<MindsInActionPage />} />
            <Route path="/minds-in-action/the-beauty-of-coding" element={<ArticlePage />} />
            <Route path="/minds-in-action/the-bias-isnt-in-you" element={<ArticlePage />} />
            <Route path="/minds-in-action/africas-digital-revolution-is-outrunning" element={<ArticlePage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </LanguageProvider>
  )
}
