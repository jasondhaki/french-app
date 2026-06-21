import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { curriculum } from '../data/curriculum'
import { useProgress } from '../hooks/useProgress'
import { useCountUp } from '../hooks/useCountUp'
import { AppHeader } from '../components/AppHeader'
import { RevealBlock } from '../components/RevealBlock'

// ── Animated greeting — letter-by-letter rise ────────────────────────────────
function AnimatedGreeting({ text }: { text: string }) {
  const [go, setGo] = useState(false)
  useEffect(() => { const t = setTimeout(() => setGo(true), 120); return () => clearTimeout(t) }, [])

  return (
    <h1 className="text-4xl sm:text-5xl font-display italic font-bold text-white mb-2 tracking-tight leading-tight">
      {text.split('').map((ch, i) => (
        <span
          key={i}
          className="inline-block"
          style={{
            opacity: go ? 1 : 0,
            transform: go ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.5s ease, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
            transitionDelay: `${i * 38}ms`,
          }}
        >
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </h1>
  )
}

// ── Stat card with count-up ───────────────────────────────────────────────────
function StatCard({
  value, suffix = '', label, accent, delay,
}: {
  value: number; suffix?: string; label: string; accent: string; delay: number
}) {
  const displayed = useCountUp(value, 900, delay)
  return (
    <div
      className="bg-white/8 hover:bg-white/14 border border-white/10 rounded-2xl px-3 sm:px-4 py-4 text-center transition-colors backdrop-blur-sm"
      style={{
        animation: `statRise 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms both`,
      }}
    >
      <p className={`text-2xl sm:text-3xl font-bold ${accent} leading-none tabular-nums`}>
        {displayed}{suffix}
      </p>
      <p className="text-xs text-slate-400 mt-1.5 leading-tight">{label}</p>
    </div>
  )
}

export default function Dashboard() {
  const { progress } = useProgress()

  const totalModules = curriculum.reduce((s, l) => s + l.modules.length, 0)
  const completedCount = progress.completedModules.length
  const totalVocab = curriculum.reduce(
    (s, l) => s + l.modules.reduce((ms, m) => ms + m.lessons.reduce((ls, lesson) => ls + lesson.vocab.length, 0), 0),
    0
  )
  const knownVocab = Object.values(progress.flashcardStatus).filter((s) => s === 'got-it').length
  const reviewVocab = Object.values(progress.flashcardStatus).filter((s) => s === 'review').length
  const overallPct = Math.round((completedCount / totalModules) * 100)
  const allDone = completedCount === totalModules

  const nextItem = (() => {
    for (const lvl of curriculum) {
      for (const m of lvl.modules) {
        if (!progress.completedModules.includes(m.id)) return { level: lvl, mod: m }
      }
    }
    return null
  })()

  const greeting = completedCount === 0 ? 'Bonjour !'
    : completedCount === totalModules ? 'Félicitations !'
    : 'Bon retour !'

  const subline = completedCount === 0
    ? 'Start your French journey — pick a level below.'
    : completedCount === totalModules
    ? "You've completed every module. Keep practising!"
    : `${completedCount} of ${totalModules} modules complete — keep going!`

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── DEPTH-0: Page base background (seen under rounded panel) */}
      <div className="relative bg-slate-950 overflow-hidden">

        {/* ── DEPTH-1: Glow atmosphere — drifts independently */}
        <div
          aria-hidden
          className="absolute -top-32 -right-28 w-[520px] h-[520px] rounded-full bg-blue-600/25 blur-3xl pointer-events-none animate-glow-drift"
        />
        <div
          aria-hidden
          className="absolute top-16 left-1/4 w-80 h-80 rounded-full bg-indigo-500/18 blur-3xl pointer-events-none animate-glow-drift-2"
          style={{ animationDelay: '3s' }}
        />
        <div
          aria-hidden
          className="absolute bottom-10 right-1/3 w-56 h-56 rounded-full bg-violet-500/15 blur-2xl pointer-events-none animate-glow-drift"
          style={{ animationDelay: '6s' }}
        />

        <AppHeader dark />

        {/* ── DEPTH-4: Hero content */}
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-28">

          {/* ── DEPTH-3: Flag — float loop */}
          <div
            className="text-5xl mb-5 drop-shadow-2xl select-none inline-block animate-float"
            aria-hidden="true"
          >
            🇫🇷
          </div>

          {/* Letter-by-letter greeting */}
          <AnimatedGreeting text={greeting} />

          {/* Subline fades in after greeting */}
          <p
            className="text-slate-400 text-base mb-10 leading-relaxed"
            style={{ animation: 'statRise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 600ms both' }}
          >
            {subline}
          </p>

          {/* Stats row — stagger rise */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <StatCard value={overallPct} suffix="%" label="Progress"         accent="text-blue-400"   delay={700} />
            <StatCard value={knownVocab}        label={`of ${totalVocab} words`} accent="text-emerald-400" delay={850} />
            <StatCard value={completedCount}    label={`of ${totalModules} modules`} accent="text-violet-400"  delay={1000} />
          </div>

          {/* Continue / Start CTA */}
          {!allDone && nextItem && (() => {
            const isA1 = nextItem.level.id === 'a1'
            const border = isA1 ? 'border-blue-500/40 hover:border-blue-400/70' : 'border-emerald-500/40 hover:border-emerald-400/70'
            const accent = isA1 ? 'text-blue-400' : 'text-emerald-400'
            const badge = isA1 ? 'bg-blue-500/20 text-blue-300' : 'bg-emerald-500/20 text-emerald-300'
            return (
              <div style={{ animation: 'statRise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 1150ms both' }}>
                <Link
                  to={`/level/${nextItem.level.id}/module/${nextItem.mod.id}`}
                  className={`group flex items-center gap-4 bg-white/8 hover:bg-white/13 border ${border} rounded-2xl p-4 sm:p-5 backdrop-blur-sm transition-all duration-200 hover:shadow-xl hover:shadow-black/20`}
                >
                  {/* Pulsing ring + number badge */}
                  <div className="relative shrink-0">
                    <div className={`absolute inset-0 rounded-xl ${isA1 ? 'bg-blue-500' : 'bg-emerald-500'} animate-pulse-ring`} />
                    <div className="relative w-12 h-12 rounded-xl bg-white/12 border border-white/15 flex items-center justify-center text-xl font-bold text-white">
                      {nextItem.mod.number}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-xs font-bold uppercase tracking-wide px-2 py-0.5 rounded-md ${badge}`}>
                        {completedCount === 0 ? 'Start here' : 'Continue'}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        {nextItem.level.id.toUpperCase()} · Module {nextItem.mod.number}
                      </span>
                    </div>
                    <p className={`font-display italic font-bold text-base leading-snug ${accent}`}>{nextItem.mod.theme}</p>
                    <p className="text-sm text-slate-400 truncate mt-0.5">{nextItem.mod.subtitle}</p>
                  </div>
                  <span className={`text-xl leading-none shrink-0 ${accent} opacity-50 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-200`}>→</span>
                </Link>
              </div>
            )
          })()}
        </div>
      </div>

      {/* ── Floating content panel — slides up over dark hero */}
      <main className="-mt-10 relative z-10 bg-gray-50 rounded-t-3xl px-4 sm:px-6 pt-8 pb-12 animate-fade-in">
        <div className="max-w-3xl mx-auto space-y-8">

          {/* Level cards */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Your levels</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {curriculum.map((level, li) => {
                const isA1 = level.id === 'a1'
                const totalLessons = level.modules.reduce((s, m) => s + m.lessons.length, 0)
                const levelCompleted = level.modules.filter((m) => progress.completedModules.includes(m.id)).length
                const pct = Math.round((levelCompleted / level.modules.length) * 100)
                const gradient = isA1 ? 'from-blue-600 to-indigo-600' : 'from-emerald-500 to-green-600'
                const softBg = isA1 ? 'bg-blue-50' : 'bg-emerald-50'
                const softText = isA1 ? 'text-blue-700' : 'text-emerald-700'
                const barColor = isA1 ? 'bg-blue-500' : 'bg-emerald-500'
                const borderHover = isA1 ? 'hover:border-blue-200' : 'hover:border-emerald-200'

                return (
                  <RevealBlock key={level.id} delay={li * 80}>
                    <Link
                      to={`/level/${level.id}`}
                      className={`group relative bg-white rounded-2xl border border-gray-100 ${borderHover} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 overflow-hidden block`}
                    >
                      <div className={`h-2 w-full bg-gradient-to-r ${gradient}`} />
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <span className={`text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${softBg} ${softText}`}>
                            {level.id.toUpperCase()}
                          </span>
                          {levelCompleted > 0 && (
                            <span className={`text-sm font-bold ${softText}`}>{pct}%</span>
                          )}
                        </div>
                        <h3 className="text-base font-bold text-gray-800 leading-snug mb-1">{level.title}</h3>
                        <p className="text-xs text-gray-400 leading-relaxed mb-5">{level.objective}</p>
                        <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3">
                          <div
                            className={`h-1.5 rounded-full transition-all duration-700 ${barColor}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-gray-400">
                            {levelCompleted === 0
                              ? `${level.modules.length} modules · ${totalLessons} lessons`
                              : `${levelCompleted} / ${level.modules.length} modules passed`}
                          </p>
                          <span className={`text-sm font-bold ${softText} group-hover:translate-x-1 transition-transform duration-200`}>
                            {levelCompleted === 0 ? 'Start' : 'Continue'} →
                          </span>
                        </div>
                      </div>
                    </Link>
                  </RevealBlock>
                )
              })}
            </div>
          </section>

          {/* Vocab shortcut */}
          <RevealBlock>
            <Link
              to="/vocab"
              className="group flex items-center justify-between bg-white rounded-2xl border border-gray-100 hover:border-violet-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 p-5 block"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xl shadow-sm shrink-0">
                  🗂️
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">Vocab review</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {totalVocab} terms
                    {knownVocab > 0 && ` · ✓ ${knownVocab} known`}
                    {reviewVocab > 0 && ` · 🔁 ${reviewVocab} to review`}
                  </p>
                </div>
              </div>
              <span className="text-gray-300 group-hover:text-violet-400 group-hover:translate-x-1 transition-all duration-200 text-lg font-light shrink-0">→</span>
            </Link>
          </RevealBlock>

          {/* Module breakdown */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">All modules</h2>
            <RevealBlock>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {curriculum.map((level, li) => {
                  const isA1 = level.id === 'a1'
                  const accentBg = isA1 ? 'bg-blue-50' : 'bg-emerald-50'
                  const accentText = isA1 ? 'text-blue-600' : 'text-emerald-600'
                  const dotPassed = isA1 ? 'bg-blue-500 text-white' : 'bg-emerald-500 text-white'
                  return (
                    <div key={level.id} className={li > 0 ? 'border-t border-gray-100' : ''}>
                      <div className={`px-5 py-3 ${accentBg} flex items-center gap-2`}>
                        <span className={`text-xs font-bold uppercase tracking-widest ${accentText}`}>
                          {level.id.toUpperCase()}
                        </span>
                        <span className="text-xs text-gray-400">— {level.title}</span>
                      </div>
                      <ul className="divide-y divide-gray-50">
                        {level.modules.map((m) => {
                          const passed = progress.completedModules.includes(m.id)
                          const score = progress.quizScores[m.id]
                          return (
                            <li key={m.id}>
                              <Link
                                to={`/level/${level.id}/module/${m.id}`}
                                className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50/80 transition-colors group"
                              >
                                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                                  passed ? dotPassed : 'bg-gray-100 text-gray-400'
                                }`}>
                                  {passed ? '✓' : m.number}
                                </span>
                                <span className="flex-1 min-w-0">
                                  <span className="text-sm font-display italic font-medium text-gray-700">{m.theme}</span>
                                  <span className="text-xs text-gray-400 ml-2 hidden sm:inline">{m.subtitle}</span>
                                </span>
                                {passed && score !== undefined && (
                                  <span className={`text-xs font-bold px-1.5 py-0.5 rounded-md ${isA1 ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                    {score}%
                                  </span>
                                )}
                                <span className="text-gray-300 group-hover:text-gray-400 group-hover:translate-x-0.5 transition-all text-sm shrink-0">→</span>
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </RevealBlock>
          </section>
        </div>
      </main>
    </div>
  )
}
