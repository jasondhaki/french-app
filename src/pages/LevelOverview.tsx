import { Link, useParams } from 'react-router-dom'
import { curriculum } from '../data/curriculum'
import { useProgress } from '../hooks/useProgress'
import { AppHeader } from '../components/AppHeader'
import { RevealBlock } from '../components/RevealBlock'

export default function LevelOverview() {
  const { levelId } = useParams()
  const { progress } = useProgress()
  const level = curriculum.find((l) => l.id === levelId)

  if (!level) return <div className="p-8 text-red-500">Level not found.</div>

  const isA1 = level.id === 'a1'
  const gradient = isA1 ? 'from-blue-600 to-indigo-600' : 'from-emerald-500 to-green-600'
  const chipBg = isA1 ? 'bg-blue-100/70 text-blue-700' : 'bg-emerald-100/70 text-emerald-700'
  const barColor = isA1 ? 'bg-blue-300' : 'bg-emerald-300'
  const badgePassed = isA1 ? 'bg-blue-500' : 'bg-emerald-500'
  const scoreBadge = isA1 ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'
  const borderPassed = isA1 ? 'border-l-blue-400' : 'border-l-emerald-400'
  const hoverBorder = isA1 ? 'hover:border-l-blue-300' : 'hover:border-l-emerald-300'
  const accentHover = isA1 ? 'group-hover:text-blue-600' : 'group-hover:text-emerald-600'

  const completedCount = level.modules.filter((m) => progress.completedModules.includes(m.id)).length
  const pct = Math.round((completedCount / level.modules.length) * 100)

  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader breadcrumbs={[{ label: level.id.toUpperCase(), to: `/level/${level.id}` }]} />

      {/* Hero */}
      <div className={`relative bg-gradient-to-r ${gradient} text-white overflow-hidden`}>
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 py-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/20">
              {level.id.toUpperCase()}
            </span>
          </div>
          <h1 className="text-2xl font-display font-bold mb-2 tracking-tight">{level.title}</h1>
          <p className="text-white/75 text-sm leading-relaxed max-w-xl mb-6">{level.objective}</p>

          {/* Progress */}
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-white/20 rounded-full h-2 max-w-xs">
              <div
                className={`h-2 rounded-full ${barColor} transition-all duration-700`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-white/80 text-xs font-semibold">
              {completedCount} / {level.modules.length} modules
            </span>
            {pct > 0 && (
              <span className="text-white/60 text-xs">{pct}%</span>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
          {level.modules.length} modules
        </p>

        <div className="space-y-2.5">
          {level.modules.map((mod, mi) => {
            const passed = progress.completedModules.includes(mod.id)
            const score = progress.quizScores[mod.id]

            return (
              <RevealBlock key={mod.id} delay={mi * 50}>
              <Link
                to={`/level/${level.id}/module/${mod.id}`}
                className={`group flex gap-4 items-start bg-white rounded-2xl border-l-4 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 p-5 ${
                  passed ? `${borderPassed} bg-white` : `border-l-transparent ${hoverBorder}`
                }`}
              >
                {/* Badge */}
                <div
                  className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105 ${
                    passed ? badgePassed : isA1 ? 'bg-blue-500' : 'bg-emerald-500'
                  }`}
                >
                  {passed ? '✓' : mod.number}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <div>
                      <p className="font-display italic font-bold text-gray-800 leading-snug">{mod.theme}</p>
                      <p className="text-sm text-gray-400 mt-0.5">{mod.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 mt-0.5">
                      {passed && score !== undefined && (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${scoreBadge}`}>
                          {score}%
                        </span>
                      )}
                      <span className={`text-gray-300 ${accentHover} group-hover:translate-x-0.5 transition-all duration-200 text-base`}>→</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 mb-3 leading-relaxed">{mod.goals}</p>

                  {/* Grammar chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {mod.grammarFocus.map((g, i) => (
                      <span key={i} className={`text-xs px-2 py-0.5 rounded-md font-medium ${chipBg}`}>
                        {g}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-gray-300 mt-3">
                    {mod.lessons.length} lessons · {mod.lessons.reduce((s, l) => s + l.exercises.length, 0)} exercises
                  </p>
                </div>
              </Link>
              </RevealBlock>
            )
          })}
        </div>
      </main>
    </div>
  )
}
