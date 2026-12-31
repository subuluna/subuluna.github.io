/** Les mots arabes des photos : les illustrations arrivent avec des étiquettes vides, on les remplit ici. */
import { ENCRE, Trait } from './pieces'

type Mot = { mot: string; x: number; y: number; size: number; tilt?: number; fill?: string; fond?: [number, number] }

/** (x, y) : le milieu de l'étiquette, sur 400 × 300 ; `fond` : un bout de papier dessous, [largeur, hauteur]. */
const MOTS: Record<string, Mot[]> = {
  ecrit: [{ mot: 'دَرْسٌ', x: 152, y: 78, size: 32, tilt: -3 }, { mot: 'كِتَابٌ · بَابٌ · دَارٌ', x: 132, y: 128, size: 18, tilt: -3, fill: '#2f4f9e' }],
  tienne: [{ mot: 'كِتَابِي', x: 206, y: 188, size: 32, fill: '#f3cf6b' }],
  petiteporte: [{ mot: 'بَابٌ', x: 198, y: 116, size: 28 }],
  envers: [{ mot: 'بَابِي', x: 203, y: 133, size: 30 }],
  carton: [{ mot: 'دَارٌ', x: 198, y: 103, size: 32 }],
  sonnette: [{ mot: 'جَرَسٌ', x: 303, y: 225, size: 27 }],
  coin: [{ mot: 'دَرْسُ كَرِيمٍ', x: 198, y: 219, size: 32, tilt: -7, fond: [134, 50] }],
  bouchon: [{ mot: 'تُوتٌ', x: 200, y: 235, size: 28, tilt: 3 }],
  troisvers: [{ mot: 'دُودٌ', x: 200, y: 272, size: 27 }],
  frigo: [{ mot: 'بَارِدٌ', x: 209, y: 240, size: 24, tilt: -3 }],
  entree: [{ mot: 'بَابُ دَارِي', x: 205, y: 40, size: 32 }],
  page: [{ mot: 'صَفْحَتِي الْأُولَى', x: 196, y: 92, size: 42 }],
  plancher: [{ mot: 'دَارِي', x: 187, y: 255, size: 28 }],
}

export const Etiquettes = ({ name }: { name: string }) => (
  <>
    {(MOTS[name] ?? []).map(({ mot, x, y, size, tilt = 0, fill = ENCRE, fond }) => (
      <g key={mot} transform={`translate(${x} ${y}) rotate(${tilt})`}>
        {fond && <rect x={-fond[0] / 2} y={-fond[1] / 2} width={fond[0]} height={fond[1]} rx="8" fill="#f1e3cd" />}
        <Trait x={0} y={size * 0.24} size={size} fill={fill}>{mot}</Trait>
      </g>
    ))}
  </>
)
