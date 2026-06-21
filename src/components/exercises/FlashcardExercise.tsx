import { useState } from 'react'
import { useProgress, type FlashcardStatus } from '../../hooks/useProgress'

type Props = {
  fr: string
  en: string
  storageKey: string
}

export function FlashcardExercise({ fr, en, storageKey }: Props) {
  const { progress, setFlashcard } = useProgress()
  const savedStatus = progress.flashcardStatus[storageKey] ?? null

  const [flipped, setFlipped] = useState(false)
  const [status, setStatus] = useState<FlashcardStatus | null>(savedStatus)

  function markStatus(s: FlashcardStatus | null) {
    setStatus(s)
    setFlashcard(storageKey, s)
  }

  const frontBg =
    status === 'got-it'
      ? 'bg-emerald-50 border-emerald-200'
      : status === 'review'
      ? 'bg-amber-50 border-amber-200'
      : 'bg-white border-gray-200'

  return (
    <div>
      <div
        style={{ perspective: '1000px' }}
        className="cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          style={{
            transformStyle: 'preserve-3d',
            transition: 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            position: 'relative',
            height: '170px',
          }}
        >
          {/* Front — French */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl border shadow-sm px-5 text-center transition-colors ${frontBg}`}
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-300 mb-2.5">French</p>
            <p className="text-2xl font-display italic font-bold text-gray-800 leading-tight">{fr}</p>
            <p className="text-[10px] text-gray-300 mt-3.5 tracking-wide">tap to reveal</p>
          </div>

          {/* Back — English */}
          <div
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: 'linear-gradient(135deg, #111827 0%, #1e1b4b 100%)' }}
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl shadow-sm px-5 text-center"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2.5">English</p>
            <p className="text-xl font-display font-bold text-white leading-tight">{en}</p>
          </div>
        </div>
      </div>

      {/* Action buttons — shown when flipped and no status */}
      {flipped && status === null && (
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => markStatus('got-it')}
            className="flex-1 py-2 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-semibold hover:bg-emerald-100 transition-colors border border-emerald-200 active:scale-[0.98]"
          >
            ✓ Got it
          </button>
          <button
            onClick={() => markStatus('review')}
            className="flex-1 py-2 rounded-xl bg-amber-50 text-amber-700 text-sm font-semibold hover:bg-amber-100 transition-colors border border-amber-200 active:scale-[0.98]"
          >
            🔁 Review later
          </button>
        </div>
      )}

      {/* Status badge — tap to reset */}
      {status !== null && (
        <button
          onClick={() => { markStatus(null); setFlipped(false) }}
          className={`mt-3 w-full py-2 rounded-xl text-sm font-semibold border transition-colors active:scale-[0.98] ${
            status === 'got-it'
              ? 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100'
              : 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100'
          }`}
        >
          {status === 'got-it' ? '✓ Known — tap to reset' : '🔁 For review — tap to reset'}
        </button>
      )}
    </div>
  )
}
