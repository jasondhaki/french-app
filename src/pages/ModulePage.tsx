import { Link, useParams } from 'react-router-dom'
import { curriculum } from '../data/curriculum'
import { ExerciseBlock } from '../components/exercises/ExerciseBlock'
import { useProgress } from '../hooks/useProgress'
import { AppHeader } from '../components/AppHeader'

function ProTip({ tip }: { tip: string }) {
  return (
    <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 flex gap-3">
      <span className="text-xl shrink-0 mt-0.5">💡</span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-amber-700 mb-1">Pro tip</p>
        <p className="text-sm text-amber-900 leading-relaxed">{tip}</p>
      </div>
    </div>
  )
}

export default function ModulePage() {
  const { levelId, moduleId } = useParams()
  const { progress } = useProgress()
  const level = curriculum.find((l) => l.id === levelId)
  const mod = level?.modules.find((m) => m.id === moduleId)

  if (!level || !mod) return <div className="p-8 text-red-500">Module not found.</div>

  const isA1 = level.id === 'a1'
  const gradient = isA1 ? 'from-blue-600 to-indigo-600' : 'from-emerald-500 to-green-600'
  const accentText = isA1 ? 'text-blue-700' : 'text-emerald-700'
  const accentBg = isA1 ? 'bg-blue-600' : 'bg-emerald-500'
  const accentBgSoft = isA1 ? 'bg-blue-50' : 'bg-emerald-50'
  const accentBorder = isA1 ? 'border-blue-200' : 'border-emerald-200'
  const accentBorderL = isA1 ? 'border-l-blue-400' : 'border-l-emerald-400'
  const grammarCalloutBg = isA1 ? 'bg-blue-50/60' : 'bg-emerald-50/60'
  const grammarCalloutBorder = isA1 ? 'border-l-blue-400' : 'border-l-emerald-400'
  const lessonBadge = isA1 ? 'bg-blue-600' : 'bg-emerald-500'

  const passed = progress.completedModules.includes(mod.id)
  const prevScore = progress.quizScores[mod.id]

  const modIdx = level.modules.findIndex((m) => m.id === mod.id)
  const prevMod = level.modules[modIdx - 1]
  const nextMod = level.modules[modIdx + 1]

  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader
        breadcrumbs={[
          { label: level.id.toUpperCase(), to: `/level/${level.id}` },
          { label: mod.theme },
        ]}
      />

      {/* Module hero */}
      <div className={`relative bg-gradient-to-r ${gradient} text-white overflow-hidden`}>
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/5 pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 py-8">
          <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1">
            Module {mod.number}
          </p>
          <h1 className="text-2xl font-display italic font-bold mb-1 tracking-tight">{mod.theme}</h1>
          <p className="text-white/80 text-sm mb-1">{mod.subtitle}</p>
          <p className="text-white/55 text-xs leading-relaxed max-w-xl mt-2">{mod.goals}</p>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-5 animate-fade-in">
        {mod.tip && <ProTip tip={mod.tip} />}

        {/* Lessons */}
        {mod.lessons.map((lesson, idx) => (
          <div
            key={lesson.id}
            className={`bg-white rounded-2xl border-l-4 border ${accentBorderL} border-gray-100 shadow-sm overflow-hidden animate-fade-in`}
          >
            {/* Lesson header */}
            <div className="px-6 pt-5 pb-4 border-b border-gray-50 flex items-center gap-3">
              <span className={`w-7 h-7 rounded-lg ${lessonBadge} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}>
                {idx + 1}
              </span>
              <h2 className="text-sm font-bold text-gray-800">{lesson.title}</h2>
            </div>

            <div className="px-6 py-5 space-y-7">
              {/* Grammar callout */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Grammar</p>
                <div className={`border-l-4 ${grammarCalloutBorder} ${grammarCalloutBg} rounded-r-xl px-4 py-3`}>
                  <p className="text-sm text-gray-700 leading-relaxed">{lesson.grammarNote}</p>
                </div>
              </div>

              {/* Examples */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Examples</p>
                <div className="rounded-xl border border-gray-100 overflow-hidden">
                  {lesson.examples.map((ex, i) => (
                    <div
                      key={i}
                      className={`flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 px-4 py-3 ${
                        i % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'
                      } ${i > 0 ? 'border-t border-gray-50' : ''}`}
                    >
                      <span className={`text-base font-display italic font-bold ${accentText} leading-snug min-w-0`}>{ex.fr}</span>
                      <span className="text-sm text-gray-400 leading-snug min-w-0 sm:before:content-['—'] sm:before:mr-2 sm:before:text-gray-300">{ex.en}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vocabulary */}
              {lesson.vocab.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Vocabulary</p>
                  <div className="rounded-xl border border-gray-100 overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm min-w-[280px]">
                      <thead>
                        <tr className={`${accentBgSoft} text-xs text-gray-500 uppercase tracking-wide`}>
                          <th className="text-left px-4 py-2.5 font-semibold w-1/2">French</th>
                          <th className="text-left px-4 py-2.5 font-semibold w-1/2">English</th>
                        </tr>
                      </thead>
                      <tbody>
                        {lesson.vocab.map((v, i) => (
                          <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'} border-t border-gray-50`}>
                            <td className={`px-4 py-3 font-display italic font-semibold ${accentText}`}>{v.fr}</td>
                            <td className="px-4 py-3 text-gray-500">{v.en}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Exercises */}
              <ExerciseBlock
                exercises={lesson.exercises}
                accentColor={isA1 ? 'blue' : 'green'}
                lessonId={lesson.id}
              />
            </div>
          </div>
        ))}

        {/* Quiz CTA */}
        <div className={`bg-white rounded-2xl border shadow-sm p-5 flex flex-col sm:flex-row sm:items-center gap-4 transition-colors ${
          passed
            ? `${accentBorder} ${accentBgSoft}`
            : 'border-gray-200'
        }`}>
          <div className="flex-1">
            <p className="text-sm font-bold text-gray-800">
              {passed ? '✓ Module quiz passed!' : 'Ready to test yourself?'}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              {passed
                ? `Best score: ${prevScore}% — retake anytime.`
                : 'Score 70%+ to mark this module complete.'}
            </p>
          </div>
          <Link
            to={`/level/${levelId}/module/${moduleId}/quiz`}
            className={`shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold text-white ${accentBg} hover:opacity-90 hover:shadow-md transition-all text-center shadow-sm`}
          >
            {passed ? 'Retake quiz' : 'Take quiz →'}
          </Link>
        </div>

        {/* Prev / Next module navigation */}
        {(prevMod || nextMod) && (
          <div className="flex gap-3 pt-2">
            {prevMod ? (
              <Link
                to={`/level/${levelId}/module/${prevMod.id}`}
                className="flex-1 flex items-center gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 p-4 group transition-all duration-200"
              >
                <span className="text-gray-300 group-hover:text-gray-500 transition-colors text-lg shrink-0">←</span>
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">Previous</p>
                  <p className="text-sm font-display italic font-semibold text-gray-700 truncate">{prevMod.theme}</p>
                </div>
              </Link>
            ) : <div className="flex-1" />}

            {nextMod ? (
              <Link
                to={`/level/${levelId}/module/${nextMod.id}`}
                className="flex-1 flex items-center justify-end gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 p-4 group transition-all duration-200"
              >
                <div className="min-w-0 text-right">
                  <p className="text-xs text-gray-400">Next</p>
                  <p className="text-sm font-display italic font-semibold text-gray-700 truncate">{nextMod.theme}</p>
                </div>
                <span className="text-gray-300 group-hover:text-gray-500 transition-colors text-lg shrink-0">→</span>
              </Link>
            ) : <div className="flex-1" />}
          </div>
        )}
      </main>
    </div>
  )
}
