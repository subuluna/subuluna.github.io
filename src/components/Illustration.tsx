const images = import.meta.glob<string>('../assets/illustrations/*.webp', {
  eager: true, query: '?url', import: 'default',
})

const variants: Record<string, string> = {
  lesoleil: 'soleil', letoile: 'etoile', laneige: 'neige', lours: 'ours',
  lapomme: 'pomme', pleinelune: 'lune',
}

export const illustration = (name: string): string | undefined =>
  images[`../assets/illustrations/${variants[name] ?? name}.webp`]
