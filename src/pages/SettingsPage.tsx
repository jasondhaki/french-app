import { useState } from 'react'
import { useProgress } from '../hooks/useProgress'
import { curriculum } from '../data/curriculum'
import { AppHeader } from '../components/AppHeader'

function CircleProgress({ pct }: { pct: number }) {
  const r = 38
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  return (
    <svg width="96" height="96" viewBox="0 0 100 100" className="-rotate-90">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#e2e8f0" strokeWidth="7" />
      <circle
        cx="50" cy="50" r={r} fill="none"
        stroke="url(#pg)" strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
        className="transition-all duration-700"
      />
      <defs>
        <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function SettingsPage() {
  const { progress, reset } = useProgress()
  const [confirmed, setConfirmed] = useState(false)

  const totalModules = curriculum.reduce((s, l) => s + l.modules.length, 0)
  const completedCount = progress.completedModules.length
  const flashcardsDone = Object.values(progress.flashcardStatus).filter((s) => s === 'got-it').length
  const totalVocab = curriculum.reduce(
    (s, l) => s + l.modules.reduce((ms, m) => ms + m.lessons.reduce((ls, lesson) => ls + lesson.vocab.length, 0), 0),
    0
  )

  function handleReset() {
    if (!confirmed) { setConfirmed(true); return }
    reset()
    setConfirmed(false)
  }

  const overallPct = Math.round((completedCount / totalModules) * 100)

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppHeader breadcrumbs={[{ label: 'Settings' }]} />

      <main className="max-w-xl mx-auto px-4 sm:px-6 py-10 w-full space-y-5 animate-fade-in">
        <div>
          <h2 className="text-2xl font-display font-bold text-gray-800 mb-1">Settings</h2>
          <p className="text-sm text-gray-400">Manage your progress and preferences.</p>
        </div>

        {/* Progress summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">Your progress</p>

          <div className="flex items-center gap-6 mb-6">
            {/* Circle */}
            <div className="relative shrink-0">
              <CircleProgress pct={overallPct} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-gray-800 tabular-nums leading-none">{overallPct}%</span>
                <span className="text-[10px] text-gray-400 mt-0.5 font-medium">done</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Modules passed</span>
                <span className="text-sm font-bold text-gray-800">{completedCount} / {totalModules}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Words known</span>
                <span className="text-sm font-bold text-gray-800">{flashcardsDone} / {totalVocab}</span>
              </div>
              {completedCount > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Best quiz score</span>
                  <span className="text-sm font-bold text-indigo-600">
                    {Math.max(...Object.values(progress.quizScores).filter(Boolean) as number[])}%
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Full progress bar */}
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>

        {/* Reset */}
        <div className="bg-white rounded-2xl border border-red-100 shadow-sm p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-red-400/70 mb-1">Danger zone</p>
          <h3 className="text-sm font-semibold text-gray-700 mb-1 mt-3">Reset all progress</h3>
          <p className="text-xs text-gray-400 mb-4 leading-relaxed">
            Clears all completed modules, quiz scores, and flashcard status. This cannot be undone.
          </p>
          {confirmed ? (
            <div className="space-y-3 animate-slide-up">
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <p className="text-sm text-red-700 font-semibold">Are you sure? All progress will be lost permanently.</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition-colors active:scale-[0.98]"
                >
                  Yes, reset everything
                </button>
                <button
                  onClick={() => setConfirmed(false)}
                  className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 text-sm font-bold hover:bg-gray-200 transition-colors active:scale-[0.98]"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={handleReset}
              disabled={completedCount === 0 && flashcardsDone === 0}
              className="px-5 py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-semibold border border-red-200 hover:bg-red-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              Reset all progress
            </button>
          )}
        </div>
      </main>
    </div>
  )
}
