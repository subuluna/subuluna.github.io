import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { About } from './components/About'
import { Featured } from './components/Featured'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Library } from './components/Library'
import { Method } from './components/Method'
import { Paths } from './components/Paths'
import { Preview } from './components/Preview'
import { Reader } from './components/Reader'
import type { Book } from './data/catalog'
import { useRoute } from './lib/route'

export function App() {
  const route = useRoute()
  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        onClick={() => document.getElementById('contenu')?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-night"
      >
        Aller au contenu
      </button>
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        {route.page === 'chapter' ? <Reader slug={route.course} n={route.chapter} /> : <Home anchor={route.anchor} />}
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
      <Hero />
      <Featured onPreview={setPreview} />
      <Library onPreview={setPreview} />
      <Method />
      <Paths onPreview={setPreview} />
      <About />
      <Preview book={preview} onClose={() => setPreview(null)} />
    </>
  )
}
