import { Arabic, Rich } from '../Arabic'
import { Signe } from './Signe'

/** Espaces insécables du français : jamais de « ? » seul au début d'une ligne. */
const fine = (text: string) =>
  text
    .replace(/ (?=[?!:;»])/g, '\u00A0')
    .replace(/([«—]) /g, '$1\u00A0')
    .replace(/\b(porte|page|chapitre|verset) (?=\d)/gi, '$1\u00A0')

/** Des mots du Coran, entre leurs parenthèses fleuries, gardent toujours tous leurs signes, quel que soit le réglage des voyelles. Entre ⟦ ⟧, un signe montré seul. */
const ENTIERS = /(﴿[^﴾]+﴾|⟦[^⟧]+⟧)/
const Morceau = ({ children }: { children: string }) =>
  ENTIERS.test(children)
    ? children.split(ENTIERS).map((part, i) =>
        part.startsWith('⟦') ? (
          <Signe key={i} taille="ligne">
            {part.slice(1, -1)}
          </Signe>
        ) : i % 2 ? (
          <Arabic key={i} alwaysVowelled className="whitespace-nowrap">
            {part}
          </Arabic>
        ) : (
          <Rich key={i}>{part}</Rich>
        ),
      )
    : <Rich>{children}</Rich>

/** Texte du livre : `*mâ*` passe en italique, l'arabe prend sa police et son sens de lecture. */
export const Texte = ({ children }: { children: string }) =>
  fine(children)
    .split(/\*([^*]+)\*/)
    // *dar-sun* ne se coupe pas au trait d'union.
    .map((part, i) => (i % 2 ? <em key={i} className={/\s/.test(part) ? undefined : 'whitespace-nowrap'}>{part}</em> : <Morceau key={i}>{part}</Morceau>))
