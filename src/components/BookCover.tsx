import type { CSSProperties } from 'react'
import { themeOf, type Book } from '../data/catalog'
import { illustration } from './Illustration'

/** Couverture décorative, l'illustration `manuel-<id>` ou un fond coloré : le titre est toujours répété en texte à côté. */
export function BookCover({ book, className = '', style }: { book: Book; className?: string; style?: CSSProperties }) {
  const image = illustration(`manuel-${book.id.replace('/', '-')}`)
  if (image) return <img src={image} alt="" loading="lazy" className={`block aspect-[2/3] rounded-3xl object-cover shadow-lg ${className}`} style={style} />
  const theme = themeOf(book)
  const arabic = book.arabicTitle ?? theme.arabic
  return (
    <div
      aria-hidden
      className={`relative flex aspect-[5/6] flex-col items-center justify-center overflow-hidden rounded-3xl p-4 text-center text-white shadow-lg ${className}`}
      style={{ background: `linear-gradient(150deg, color-mix(in srgb, ${theme.color}, #fff 18%), ${theme.color})`, ...style }}
    >
      <span className="absolute -top-8 -right-8 size-28 rounded-full bg-white/15" />
      <span className="absolute -bottom-10 -left-6 size-24 rounded-full bg-white/10" />
      <svg viewBox="0 0 64 64" className="relative size-12 fill-none stroke-[#ffd27a] stroke-[2.5]" dangerouslySetInnerHTML={{ __html: theme.ornament }} />
      {arabic && (
        <span lang="ar" dir="rtl" className="relative mt-1 text-xl leading-[1.8]! text-[#ffe3a6]">
          {arabic}
        </span>
      )}
      <span className="relative mt-1 line-clamp-3 font-display text-base leading-tight font-semibold">{book.title}</span>
    </div>
  )
}
