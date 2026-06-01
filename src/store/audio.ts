'use client'

import { create } from 'zustand'

interface AudioTrack {
  id: string
  title: string
  titleAr: string
  url: string
  duration: string
}

interface AudioState {
  currentTrack: AudioTrack | null
  isPlaying: boolean
  queue: AudioTrack[]
  play: (track: AudioTrack) => void
  pause: () => void
  resume: () => void
  togglePlay: () => void
  addToQueue: (track: AudioTrack) => void
  removeFromQueue: (id: string) => void
  next: () => void
  prev: () => void
  clearQueue: () => void
}

export const useAudioStore = create<AudioState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  queue: [],

  play: (track) => set({ currentTrack: track, isPlaying: true }),

  pause: () => set({ isPlaying: false }),

  resume: () => {
    if (get().currentTrack) set({ isPlaying: true })
  },

  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),

  addToQueue: (track) => set((s) => ({ queue: [...s.queue, track] })),

  removeFromQueue: (id) =>
    set((s) => ({ queue: s.queue.filter((t) => t.id !== id) })),

  next: () => {
    const { queue, currentTrack } = get()
    if (queue.length === 0) return
    const currentIndex = queue.findIndex((t) => t.id === currentTrack?.id)
    const nextIndex = currentIndex + 1
    if (nextIndex < queue.length) {
      set({ currentTrack: queue[nextIndex], isPlaying: true })
    }
  },

  prev: () => {
    const { queue, currentTrack } = get()
    if (queue.length === 0) return
    const currentIndex = queue.findIndex((t) => t.id === currentTrack?.id)
    const prevIndex = currentIndex - 1
    if (prevIndex >= 0) {
      set({ currentTrack: queue[prevIndex], isPlaying: true })
    }
  },

  clearQueue: () => set({ queue: [] }),
}))
