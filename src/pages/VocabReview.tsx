import { useState, useEffect, useCallback } from 'react'
import { curriculum } from '../data/curriculum'
import { useProgress, type FlashcardStatus } from '../hooks/useProgress'
import { AppHeader } from '../components/AppHeader'

type VocabCard = {
  fr: string
  en: string
  levelId: 'a1' | 'a2'
  moduleTheme: string
  lessonTitle: string
  storageKey: string
}

const allCards: VocabCard[] = curriculum.flatMap((level) =>
  level.modules.flatMap((mod) =>
    mod.lessons.flatMap((lesson, _li) =>
      lesson.vocab.map((v, vi) => ({
        fr: v.fr,
        en: v.en,
        levelId: level.id as 'a1' | 'a2',
        moduleTheme: mod.theme,
        lessonTitle: lesson.title,
        storageKey: `vocab-${lesson.id}-${vi}`,
      }))
    )
  )
)

type LevelFilter = 'all' | 'a1' | 'a2'
type StatusFilter = 'all' | 'review' | 'unstudied'

export default function VocabReview() {
  const { progress, setFlashcard } = useProgress()

  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sourceFilter, setSourceFilter] = useState<'all' | 'completed'>('all')
  const [cardIdx, setCardIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const completedModules = progress.completedModules

  const deck = allCards.filter((card) => {
    if (levelFilter !== 'all' && card.levelId !== levelFilter) return false
    if (sourceFilter === 'completed') {
      const modId = card.storageKey.split('-').slice(1, 3).join('-')
      if (!completedModules.includes(modId)) return false
    }
    const status = progress.flashcardStatus[card.storageKey] ?? null
    if (statusFilter === 'review') return status === 'review'
    if (statusFilter === 'unstudied') return status === null
    return true
  })

  const safeIdx = deck.length === 0 ? 0 : Math.min(cardIdx, deck.length - 1)
  const card = deck[safeIdx] ?? null

  const knownCount = deck.filter((c) => progress.flashcardStatus[c.storageKey] === 'got-it').length
  const reviewCount = deck.filter((c) => progress.flashcardStatus[c.storageKey] === 'review').length

  useEffect(() => { setFlipped(false) }, [safeIdx])

  const prev = useCallback(() => {
    setCardIdx((i) => Math.max(0, i - 1))
    setFlipped(false)
  }, [])

  const next = useCallback(() => {
    setCardIdx((i) => Math.min(deck.length - 1, i + 1))
    setFlipped(false)
  }, [deck.length])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === ' ') { e.preventDefault(); setFlipped((f) => !f) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  function changeFilter(level: LevelFilter, status: StatusFilter, source: 'all' | 'completed') {
    setLevelFilter(level)
    setStatusFilter(status)
    setSourceFilter(source)
    setCardIdx(0)
    setFlipped(false)
  }

  function markCard(status: FlashcardStatus | null) {
    if (!card) return
    setFlashcard(card.storageKey, status)
    if (safeIdx < deck.length - 1) {
      setCardIdx(safeIdx + 1)
      setFlipped(false)
    }
  }

  const isA1Card = card?.levelId === 'a1'
  const cardAccent = isA1Card ? 'text-blue-600' : 'text-emerald-600'
  const cardBadge = isA1Card
    ? 'bg-blue-100 text-blue-700 border border-blue-200'
    : 'bg-emerald-100 text-emerald-700 border border-emerald-200'

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppHeader breadcrumbs={[{ label: 'Vocab Review' }]} />

      {/* Hero */}
      <div className="relative bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
          {['Bonjour', 'Merci', 'Parler', 'Amour', 'École', 'Liberté'].map((word, i) => (
            <span
              key={word}
              className="absolute font-display italic font-bold text-white/5 text-4xl sm:text-5xl whitespace-nowrap"
              style={{
                top: `${10 + i * 14}%`,
                left: `${-5 + i * 18}%`,
                transform: `rotate(${-8 + i * 3}deg)`,
              }}
            >
              {word}
            </span>
          ))}
        </div>
        <div className="relative max-w-2xl mx-auto px-6 py-9">
          <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Vocabulary</p>
          <h2 className="text-3xl font-display italic font-bold mb-2 tracking-tight">Vocab Review</h2>
          <p className="text-white/60 text-sm">Flip cards · track what you know · ← → or spacebar</p>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 w-full animate-fade-in">
        {/* Filter bar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6 space-y-3">
          {/* Level filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="hidden sm:block text-xs font-bold text-gray-300 uppercase tracking-widest w-12 shrink-0">Level</span>
            {(['all', 'a1', 'a2'] as const).map((l) => (
              <button
                key={l}
                onClick={() => changeFilter(l, statusFilter, sourceFilter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                  levelFilter === l
                    ? l === 'a1' ? 'bg-blue-600 text-white shadow-sm'
                      : l === 'a2' ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-gray-900 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {l === 'all' ? 'All levels' : l.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="hidden sm:block text-xs font-bold text-gray-300 uppercase tracking-widest w-12 shrink-0">Show</span>
            {([
              { key: 'all', label: 'All cards' },
              { key: 'review', label: '🔁 Review' },
              { key: 'unstudied', label: 'Unstudied' },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => changeFilter(levelFilter, key, sourceFilter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                  statusFilter === key
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Source filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="hidden sm:block text-xs font-bold text-gray-300 uppercase tracking-widest w-12 shrink-0">From</span>
            {([
              { key: 'all', label: 'All modules' },
              { key: 'completed', label: '✓ Completed only' },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => changeFilter(levelFilter, statusFilter, key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                  sourceFilter === key
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Deck empty state */}
        {deck.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-14 text-center">
            <p className="text-5xl mb-4">📭</p>
            <p className="text-gray-700 font-semibold mb-1.5">No cards match this filter</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              {sourceFilter === 'completed' && completedModules.length === 0
                ? 'Complete a module quiz first to unlock vocab here.'
                : 'Try adjusting the filters above.'}
            </p>
          </div>
        ) : (
          <>
            {/* Stats row */}
            <div className="flex items-center gap-4 mb-3 text-xs">
              <span className="font-semibold text-gray-700">{deck.length} cards</span>
              {knownCount > 0 && (
                <span className="flex items-center gap-1 text-emerald-600 font-medium">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-[10px]">✓</span>
                  {knownCount} known
                </span>
              )}
              {reviewCount > 0 && (
                <span className="text-amber-600 font-medium">🔁 {reviewCount} to review</span>
              )}
            </div>

            {/* Progress strip */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                <div
                  className="h-1.5 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-300"
                  style={{ width: `${((safeIdx + 1) / deck.length) * 100}%` }}
                />
              </div>
              <span className="text-xs text-gray-400 font-medium tabular-nums shrink-0">
                {safeIdx + 1} / {deck.length}
              </span>
            </div>

            {/* Flashcard */}
            <div
              style={{ perspective: '1200px' }}
              className="cursor-pointer select-none mb-5"
              onClick={() => setFlipped((f) => !f)}
            >
              <div
                style={{
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  position: 'relative',
                  height: '280px',
                }}
              >
                {/* Front — French */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-200 shadow-lg px-10 text-center"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${cardBadge}`}>
                      {card?.levelId.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-400 font-display italic">{card?.moduleTheme}</span>
                  </div>
                  <p className={`text-5xl font-display italic font-bold ${cardAccent} leading-tight text-balance`}>
                    {card?.fr}
                  </p>
                  <p className="text-xs text-gray-300 mt-7 tracking-wide">tap to reveal translation</p>
                </div>

                {/* Back — English */}
                <div
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)' }}
                  className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl shadow-lg px-10 text-center overflow-hidden"
                >
                  <span className="text-xs font-bold text-white/30 uppercase tracking-widest mb-4">English</span>
                  <p className="text-4xl font-display font-bold text-white leading-tight text-balance">
                    {card?.en}
                  </p>
                  <p className="text-xs text-white/30 mt-6 italic">{card?.lessonTitle}</p>
                </div>
              </div>
            </div>

            {/* Got it / Review later — shown after flipping */}
            {flipped && (() => {
              const status = progress.flashcardStatus[card!.storageKey] ?? null
              return (
                <div className="flex gap-2.5 mb-5">
                  <button
                    onClick={() => markCard(status === 'got-it' ? null : 'got-it')}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold border transition-all active:scale-[0.98] ${
                      status === 'got-it'
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    ✓ Got it
                  </button>
                  <button
                    onClick={() => markCard(status === 'review' ? null : 'review')}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold border transition-all active:scale-[0.98] ${
                      status === 'review'
                        ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/20'
                        : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    🔁 Review later
                  </button>
                </div>
              )
            })()}

            {/* Navigation */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={prev}
                disabled={safeIdx === 0}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
              >
                ← Prev
              </button>
              <button
                onClick={next}
                disabled={safeIdx >= deck.length - 1}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
