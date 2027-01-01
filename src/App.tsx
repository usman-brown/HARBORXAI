import { useRef } from 'react'
import { Architecture } from './components/Architecture'
import { Capabilities } from './components/Capabilities'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Platform } from './components/Platform'
import { ScrollStory } from './components/ScrollStory'
import { Security } from './components/Security'
import { SiteHeader } from './components/SiteHeader'
import { useHarborMotion } from './hooks/useHarborMotion'

export default function App() {
  const mainRef = useRef<HTMLElement | null>(null)
  useHarborMotion(mainRef)

  return (
    <div className="app-shell">
      <SiteHeader />
      <main ref={mainRef}>
        <Hero />
        <ScrollStory />
        <Platform />
        <Architecture />
        <Security />
        <Capabilities />
        <FAQ />
        <Footer />
      </main>
    </div>
  )
}
