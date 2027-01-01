/** Les lieux du chapitre 10, « Enchanté ! » : un seul salon, celui de Saʿîd, du seuil jusqu'au moment où il s'assoit. */
import type { ReactNode } from 'react'
import { Vue } from './decors-01'
import { Halo, Lanterne, Tapis } from './decors-03'
import { LeProfesseur, Piece } from './decors-04'
import { Etagere } from './decors-05'
import { LeDirecteur } from './objets-07'
import { Coussin, Faysal, Zaynab } from './objets-10'

/** Une fenêtre sur la nuit. */
export const Nocturne = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-48 0 V-86 a48 48 0 0 1 96 0 V0 Z" fill="#8b4a22" />
    <path d="M-40 -6 V-86 a40 40 0 0 1 80 0 V-6 Z" fill="#24357f" />
    <path d="M12 -104 a15 15 0 1 0 14 22 a12 12 0 0 1 -14 -22 Z" fill="#fff6d8" />
    <circle cx="-20" cy="-82" r="2" fill="#fff" />
    <circle cx="-8" cy="-50" r="1.6" fill="#fff" />
    <circle cx="-26" cy="-36" r="1.6" fill="#fff" />
    <path d="M0 -126 V-6 M-40 -60 H40" stroke="#8b4a22" strokeWidth="4" />
    <rect x="-54" y="-6" width="108" height="9" rx="3" fill="#c9803f" />
  </g>
)

/** Un banc de coussins le long du mur. */
export const Banquette = ({ x, w, y }: { x: number; w: number; y: number }) => {
  const n = Math.round(w / 96)
  const tons = [['#c8274f', '#7a1431'], ['#1f8a72', '#0f5443'], ['#e0aa32', '#a8741a'], ['#3c62a8', '#223c72']] as const
  return (
    <g>
      <rect x={x} y={y - 6} width={w} height="34" rx="9" fill="#a9632f" />
      <rect x={x} y={y - 10} width={w} height="22" rx="10" fill="#f1d3a0" />
      {Array.from({ length: n }, (_, i) => {
        const [ton, ombre] = tons[i % 4]!
        return (
          <g key={i} transform={`translate(${x + (i + 0.5) * (w / n)} ${y - 6}) scale(0.88 1.35)`}>
            <Coussin ton={ton} ombre={ombre} />
          </g>
        )
      })}
    </g>
  )
}

export const Salon = ({ children, fenetre = 640 }: { children: ReactNode; fenetre?: number }) => (
  <Piece sol={324} haut="#ffdca8" bas="#f4bd86">
    <Halo x={400} y={140} r={280} force={0.45} />
    <Nocturne x={fenetre} y={216} />
    {children}
  </Piece>
)

/** Le plateau de cuivre et ses verres. */
const Plateau = ({ x, y, s = 1, plein = false }: { x: number; y: number; s?: number; plein?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy="12" rx="118" ry="20" fill="#3a2414" opacity="0.25" />
    <path d="M-60 0 L-46 22 H46 L60 0 Z" fill="#8b4a22" />
    <ellipse cy="0" rx="114" ry="19" fill="#b07a22" />
    <ellipse cy="-4" rx="114" ry="19" fill="#f1c566" />
    <ellipse cy="-4" rx="98" ry="14" fill="#dba63f" />
    <Vue n="the" x={-62} y={2} h={46} />
    <Vue n="the" x={62} y={2} h={46} />
    {plein ? (
      <>
        <Vue n="figues" x={-22} y={0} h={44} />
        <Vue n="olives" x={24} y={0} h={44} />
        <Vue n="fromage" x={0} y={8} h={38} />
      </>
    ) : (
      <Vue n="dattes" x={0} y={4} h={50} />
    )}
  </g>
)

export const Theiere = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M18 -30 Q34 -34 40 -52 L46 -50 Q44 -22 20 -14 Z" fill="#c9ced8" />
    <path d="M-20 -40 Q-44 -44 -42 -22 Q-40 -8 -22 -10" stroke="#aab2c0" strokeWidth="6" fill="none" />
    <path d="M-16 -46 Q0 -54 16 -46 Q30 -26 18 -2 H-18 Q-30 -26 -16 -46 Z" fill="#e3e7ee" />
    <path d="M8 -48 Q24 -26 14 -2 H18 Q30 -26 16 -46 Z" fill="#aab2c0" />
    <path d="M-14 -47 Q0 -66 14 -47 Z" fill="#c9ced8" />
    <circle cy="-60" r="4.5" fill="#e0aa32" />
    <path d="M-14 -34 Q-18 -20 -12 -10" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>
)

const Invitation = () => (
  <Salon>
    <Etagere x={40} y={104} w={220} />
    <Vue n="livre" x={86} y={106} h={62} />
    <Vue n="miel" x={156} y={106} h={62} />
    <Vue n="lanterne" x={220} y={106} h={78} />
    <Banquette x={20} w={760} y={318} />
    <Tapis x={90} y={366} w={620} h={74} />
    <LeProfesseur x={420} y={384} h={160} />
    <Theiere x={478} y={334} s={0.72} />
    <Plateau x={420} y={424} s={0.94} />
    <Vue n="fille-oasis" x={116} y={438} h={204} flip ombre={40} />
    <Vue n="garcon-soleil" x={216} y={440} h={208} flip ombre={40} />
    <Vue n="ibrahim" x={606} y={442} h={176} ombre={38} />
    <Faysal x={706} y={438} h={92} />
  </Salon>
)

const Chaussure = ({ x, y, ton }: { x: number; y: number; ton: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-15 0 V-11 Q-8 -15 -2 -11 Q6 -5 15 -5 Q19 0 15 2 H-15 Z" fill={ton} />
    <path d="M-15 0 H17 V3 H-15 Z" fill="#fff" opacity="0.7" />
  </g>
)

const Entree = () => (
  <Salon fenetre={400}>
    <path d="M16 340 V122 a74 74 0 0 1 148 0 V340 Z" fill="#8b4a22" />
    <path d="M28 340 V124 a62 62 0 0 1 124 0 V340 Z" fill="#24357f" />
    <circle cx="66" cy="112" r="2" fill="#fff" />
    <circle cx="112" cy="146" r="2" fill="#fff" />
    <circle cx="92" cy="92" r="1.6" fill="#fff" />
    <Banquette x={494} w={300} y={318} />
    <Tapis x={300} y={366} w={490} h={74} />
    {[['#c8274f', 34], ['#26346f', 74], ['#1f8a72', 114], ['#8b4a22', 154], ['#e0aa32', 194], ['#5b6676', 234]].map(([ton, x]) => (
      <Chaussure key={ton} x={Number(x)} y={360} ton={String(ton)} />
    ))}
    <Vue n="fille-oasis" x={90} y={440} h={208} flip ombre={40} />
    <Vue n="garcon-soleil" x={198} y={442} h={212} flip ombre={40} />
    <Vue n="ibrahim" x={300} y={446} h={176} flip ombre={38} />
    <Faysal x={404} y={438} h={94} />
    <LeProfesseur x={560} y={436} h={184} />
    <Theiere x={628} y={384} s={0.8} />
    <Lanterne x={740} y={432} h={92} />
  </Salon>
)

/** Les enfants assis : on ne voit d'eux que le haut, derrière le plateau. */
const Nouvelles = () => (
  <Salon fenetre={120}>
    <Etagere x={520} y={104} w={250} />
    <Vue n="livre" x={566} y={106} h={62} />
    <Vue n="livre" x={630} y={106} h={62} flip />
    <Vue n="lanterne" x={724} y={106} h={78} />
    <Banquette x={10} w={780} y={318} />
    <Tapis x={60} y={372} w={680} h={70} />
    <LeProfesseur x={606} y={436} h={186} />
    <Vue n="layla" x={118} y={418} h={186} />
    <Vue n="yusuf" x={274} y={418} h={186} />
    <path d="M26 408 q92 -20 184 0 v20 q-92 14 -184 0 Z" fill="#1f8a72" />
    <path d="M182 408 q92 -20 184 0 v20 q-92 14 -184 0 Z" fill="#c8274f" />
    <path d="M40 411 q78 -15 156 0 M196 411 q78 -15 156 0" stroke="#ffd98a" strokeWidth="3" fill="none" strokeDasharray="5 5" />
    <Plateau x={440} y={420} s={0.76} />
    <Faysal x={740} y={440} h={92} />
  </Salon>
)

const Prenoms = () => (
  <Salon fenetre={680}>
    <Banquette x={10} w={780} y={318} />
    <Tapis x={60} y={372} w={680} h={70} />
    <Faysal x={400} y={396} h={132} />
    <Vue n="yusuf" x={206} y={420} h={208} />
    <Vue n="layla" x={594} y={420} h={208} />
    <path d="M104 410 q102 -22 204 0 v22 q-102 14 -204 0 Z" fill="#c8274f" />
    <path d="M492 410 q102 -22 204 0 v22 q-102 14 -204 0 Z" fill="#1f8a72" />
    <path d="M306 402 q94 -20 188 0 v24 q-94 14 -188 0 Z" fill="#e0aa32" />
    <path d="M118 413 q88 -17 176 0 M506 413 q88 -17 176 0 M320 405 q80 -15 160 0" stroke="#fff4e0" strokeWidth="3" fill="none" strokeDasharray="5 5" />
    <Vue n="the" x={62} y={436} h={66} />
    <Vue n="dattes" x={742} y={438} h={66} />
  </Salon>
)

const PlateauDix = () => (
  <Salon fenetre={400}>
    <Banquette x={10} w={780} y={318} />
    <Tapis x={60} y={372} w={680} h={70} />
    <LeProfesseur x={526} y={404} h={172} />
    <Zaynab x={668} y={436} h={172} />
    <Theiere x={738} y={376} s={0.86} />
    <Faysal x={594} y={442} h={92} />
    <Vue n="yusuf" x={130} y={424} h={202} />
    <Vue n="ibrahim" x={264} y={492} h={262} />
    <path d="M30 416 q100 -22 200 0 v22 q-100 14 -200 0 Z" fill="#c8274f" />
    <path d="M44 419 q86 -17 172 0" stroke="#fff4e0" strokeWidth="3" fill="none" strokeDasharray="5 5" />
    <Plateau x={400} y={420} s={1.02} plein />
    <Vue n="pain" x={400} y={396} h={46} />
  </Salon>
)

const Assis = () => (
  <Salon fenetre={136}>
    <Etagere x={560} y={100} w={210} />
    <Vue n="livre" x={612} y={102} h={62} />
    <Vue n="livre" x={680} y={102} h={62} flip />
    <Banquette x={10} w={780} y={318} />
    <Tapis x={60} y={372} w={680} h={70} />
    <Halo x={340} y={250} r={170} force={0.6} />
    <clipPath id="assis-coussins">
      <rect width="800" height="416" />
    </clipPath>
    <g clipPath="url(#assis-coussins)">
      <LeProfesseur x={330} y={470} h={176} />
      <LeDirecteur x={492} y={470} h={176} />
    </g>
    <path d="M232 400 q98 -24 196 0 v32 q-98 18 -196 0 Z" fill="#c8274f" />
    <path d="M396 404 q96 -22 192 0 v28 q-96 16 -192 0 Z" fill="#3c62a8" />
    <path d="M246 403 q84 -19 168 0 M410 407 q82 -17 164 0" stroke="#ffd98a" strokeWidth="3" fill="none" strokeDasharray="5 5" />
    <Vue n="fille-oasis" x={74} y={440} h={204} flip ombre={38} />
    <Vue n="garcon-soleil" x={172} y={442} h={208} flip ombre={38} />
    <Vue n="ibrahim" x={654} y={442} h={176} ombre={36} />
    <Faysal x={744} y={440} h={92} />
    <Vue n="the" x={412} y={446} h={54} />
  </Salon>
)

export const DECORS_10 = { invitation: Invitation, entree: Entree, nouvelles: Nouvelles, prenoms: Prenoms, plateau10: PlateauDix, assis: Assis }

export const LIEUX_10: Partial<Record<keyof typeof DECORS_10, Record<string, [number, number, number, number]>>> = {
  entree: { maitre: [546, 2, 226, 390], garcon: [616, 168, 174, 262] },
  nouvelles: { maitre: [10, 15, 302, 262], soeur: [500, 67, 152, 378], frere: [335, 61, 162, 222], livre: [150, 285, 268, 82] },
  prenoms: { garcon: [290, 21, 262, 290], frere: [10, 3, 246, 312], soeur: [558, 3, 238, 312], the: [183, 321, 88, 110], dattes: [305, 369, 206, 80] },
  plateau10: { etudiante: [540, 2, 152, 350], maitre: [10, 23, 238, 272], the: [452, 61, 126, 110] },
  assis: { maitre: [378, 40, 198, 285], directeur: [562, 46, 236, 345], livre: [365, 368, 242, 78], the: [462, 324, 60, 58] },
}
