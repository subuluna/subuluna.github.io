import { useSyncExternalStore } from 'react'
import type { AudioTrack } from '../data/audioManifest'
import { getState, play, stop, subscribe, type AudioStatus } from './soundEngine'

/** État global du moteur audio (son ON/OFF, piste en cours). */
export const useSoundState = () => useSyncExternalStore(subscribe, getState, getState)

/** Lecture d'une piste depuis un composant : l'état ne vaut que pour cette piste-là. */
export function useAudio(track: AudioTrack) {
  const state = useSoundState()
  const mine = state.id === track.id
  const status: AudioStatus = mine ? state.status : 'idle'
  return {
    status,
    source: mine ? state.source : null,
    message: mine ? state.message : null,
    enabled: state.enabled,
    turn: mine && state.turn,
    toggle: () => {
      if (status === 'playing' || status === 'loading') stop()
      else void play(track)
    },
  }
}
