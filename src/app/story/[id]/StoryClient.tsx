'use client'

import { useAudioStore } from '@/store/audio'

interface StoryClientProps {
  id: string
  titleAr: string
  content: string
}

export default function StoryClient({ id, titleAr, content }: StoryClientProps) {
  const { play, currentTrack, isPlaying } = useAudioStore()

  const handlePlayAudio = () => {
    play({
      id: `audio-${id}`,
      title: id,
      titleAr,
      url: `https://audio.nooralhuda.example/${id}.mp3`,
      duration: '15:30',
    })
  }

  const isThisPlaying = currentTrack?.id === `audio-${id}` && isPlaying

  return (
    <article>
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={handlePlayAudio}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            isThisPlaying
              ? 'bg-primary text-on-primary'
              : 'bg-primary-container text-primary-dark'
          }`}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            {isThisPlaying ? (
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            ) : (
              <path d="M8 5v14l11-7z" />
            )}
          </svg>
          {isThisPlaying ? 'جاري التشغيل' : 'استمع للقصة'}
        </button>
        <span className="text-xs text-on-surface-variant">15:30</span>
      </div>

      <div className="arabic-text text-base leading-8 text-on-surface space-y-4">
        {content.split('\n\n').map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  )
}
