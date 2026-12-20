import type { CSSProperties } from 'react'
import { themeOf, type Book } from '../data/catalog'

/** Couverture décorative : le titre est toujours répété en texte à côté. */
export function BookCover({ book, className = '', style }: { book: Book; className?: string; style?: CSSProperties }) {
  const theme = themeOf(book)
  const arabic = book.arabicTitle ?? theme.arabic
  const titleSize = book.title.length > 44 ? '8cqw' : book.title.length > 24 ? '9.5cqw' : '12.5cqw'
  return (
    <div className={`book ${className}`} style={{ '--cover': theme.color, ...style } as CSSProperties} aria-hidden>
      <div className="book-body">
        <span className="book-back" />
        <span className="book-pages" />
        <div className="book-front">
          <div className="absolute inset-[5cqw] border border-gold/60" />
          <div className="absolute inset-[6.5cqw] border border-gold/25" />
          <div
            className="absolute inset-x-[10cqw] top-[17cqw] flex min-h-[78cqw] flex-col items-center justify-center border border-gold/50 px-[5cqw] py-[6cqw] text-center"
            style={{ backgroundColor: theme.color }}
          >
            <svg
              viewBox="0 0 64 64"
              className="size-[15cqw] fill-none stroke-gold-light stroke-2"
              dangerouslySetInnerHTML={{ __html: theme.ornament }}
            />
            {arabic && (
              <span lang="ar" dir="rtl" className="mt-[1cqw] text-gold-light" style={{ fontSize: '8.5cqw' }}>
                {arabic}
              </span>
            )}
            <span className="mt-[3cqw] font-serif leading-[1.08] font-semibold text-ivory" style={{ fontSize: titleSize }}>
              {book.title}
            </span>
          </div>
          <span className="absolute inset-x-0 bottom-[12cqw] text-center font-serif tracking-wide text-gold-light" style={{ fontSize: '6.5cqw' }}>
            Subuluna
          </span>
        </div>
      </div>
    </div>
  )
}
