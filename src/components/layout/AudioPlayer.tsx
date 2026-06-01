'use client'

import { useAudioStore } from '@/store/audio'

export default function AudioPlayer() {
  const { currentTrack, isPlaying, togglePlay } = useAudioStore()

  if (!currentTrack) return null

  return (
    <div className="fixed bottom-16 left-0 right-0 z-50 bg-surface-container-high border-t border-outline-variant/30 shadow-lg">
      <div className="flex items-center gap-3 px-4 py-2 max-w-lg mx-auto">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-on-surface truncate">
            {currentTrack.titleAr}
          </p>
          <p className="text-xs text-on-surface-variant truncate">
            {currentTrack.duration}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={togglePlay}
            className="p-2 rounded-full bg-primary text-on-primary hover:bg-primary-dark transition-colors"
            aria-label={isPlaying ? 'إيقاف' : 'تشغيل'}
          >
            {isPlaying ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
