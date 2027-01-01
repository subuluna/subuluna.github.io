import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { About } from './components/About'
import { AudioStatus } from './components/AudioStatus'
import { Axes } from './components/Axes'
import { Contact } from './components/Contact'
import { CourseIndex } from './components/CourseIndex'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hub } from './components/Hub'
import { Legal } from './components/Legal'
import { Library } from './components/Library'
import { Preview } from './components/Preview'
import { Message, Reader } from './components/Reader'
import { Hurdles, Ribbon, Unlocks } from './components/Story'
import { ghostButton, primaryButton } from './components/ui'
import type { Book } from './data/catalog'
import { bookOf, courses } from './data/courses'
import { resolveBook, resolveCourse } from './data/paths'
import { useProgress } from './lib/progress'
import { courseHref, useRoute, type Route } from './lib/route'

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
        <Page route={route} />
      </main>
      <Footer />
      <AudioStatus />
    </MotionConfig>
  )
}

function Page({ route }: { route: Route }) {
  if (route.page === 'home') return <Home anchor={route.anchor} />
  if (route.page === 'legal') return <Legal />
  if (route.page === 'contact') return <Contact />
  const course = route.page === 'unknown' ? undefined : resolveCourse(route.course)
  if (!course || route.page === 'unknown') return <NotFound soon={route.page === 'unknown' ? undefined : resolveBook(route.course)} />
  return route.page === 'course' ? <CourseIndex key={course.slug} course={course} filter={route.filter} /> : <Reader slug={course.slug} n={route.chapter} section={route.section} />
}

/** Adresse inconnue, ou cours pas encore ouvert (`soon`) : on le dit, et on propose les cours. */
function NotFound({ soon }: { soon?: Book }) {
  return (
    <Message title={soon ? `« ${soon.title} » arrive bientôt.` : 'Cette page n’existe pas.'}>
      <p className="max-w-lg text-muted">{soon ? 'Ce cours n’est pas encore ouvert.' : 'L’adresse a peut-être changé.'} En attendant, tu peux aller ici :</p>
      <div className="flex flex-wrap justify-center gap-3">
        {courses.map((course) => (
          <a key={course.slug} href={courseHref(course.slug)} className={primaryButton}>
            {bookOf(course)?.title ?? course.slug}
          </a>
        ))}
        <a href="#bibliotheque" className={ghostButton}>
          Toute la bibliothèque
        </a>
      </div>
    </Message>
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
      <div className="shell">
        <Ribbon scope="accueil" />
        <Hurdles scope="accueil" />
      </div>
      <Axes />
      <div className="shell -mt-14 pb-16 md:pb-24">
        <Unlocks />
      </div>
      <Library onPreview={setPreview} />
      <About />
      <Preview book={preview} onClose={() => setPreview(null)} />
    </>
  )
}
