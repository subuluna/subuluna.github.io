import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { About } from './components/About'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hub } from './components/Hub'
import { Library } from './components/Library'
import { Preview } from './components/Preview'
import { Reader } from './components/Reader'
import type { Book } from './data/catalog'
import { useProgress } from './lib/progress'
import { useRoute } from './lib/route'

export function App() {
  const route = useRoute()
  const { night } = useProgress()
  useEffect(() => {
    document.documentElement.dataset.theme = night ? 'night' : 'soleil'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', night ? '#14161f' : '#fff8ee')
  }, [night])
  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        onClick={() => document.getElementById('contenu')?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-teal-deep focus:px-5 focus:py-3 focus:text-white"
      >
        Aller au contenu
      </button>
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        {route.page === 'chapter' ? (
          <Reader slug={route.course} n={route.chapter} section={route.section} />
        ) : (
          <Home anchor={route.anchor} />
        )}
      </main>
      <Footer />
    </MotionConfig>
  )
}

function Home({ anchor }: { anchor: string }) {
  const [preview, setPreview] = useState<Book | null>(null)
  // En venant du lecteur, la section visée n'existait pas encore quand le fragment a changé.
  useEffect(() => {
    const target = anchor && document.getElementById(anchor)
    if (target) target.scrollIntoView()
    else scrollTo({ top: 0, behavior: 'instant' })
  }, [anchor])
  return (
    <>
      <Hub onPreview={setPreview} />
      <Library onPreview={setPreview} />
      <About />
      <Preview book={preview} onClose={() => setPreview(null)} />
    </>
  )
}
