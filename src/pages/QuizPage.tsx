import { useState, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { curriculum, type Exercise } from '../data/curriculum'
import { useProgress } from '../hooks/useProgress'
import { normalize } from '../utils/normalize'
import { AppHeader } from '../components/AppHeader'
import { Confetti } from '../components/Confetti'

// ── Quiz-specific question renderers ────────────────────────────────────────

function QuizMCQ({
  question, options, answer, explanation, onAnswer,
}: {
  question: string; options: string[]; answer: number; explanation?: string; onAnswer: (correct: boolean) => void
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const [shaking, setShaking] = useState<number | null>(null)
  const locked = selected !== null

  function pick(i: number) {
    if (locked) return
    setSelected(i)
    if (i !== answer) setShaking(i)
    onAnswer(i === answer)
  }

  return (
    <div>
      <p className="text-base font-medium text-gray-800 mb-4 leading-relaxed">{question}</p>
      <div className="grid gap-2">
        {options.map((opt, i) => {
          let style = 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/40 text-gray-700 cursor-pointer'
          let anim = ''
          if (locked) {
            if (i === answer) style = 'border-green-400 bg-green-50 text-green-800 cursor-default animate-pop'
            else if (i === selected) style = 'border-red-300 bg-red-50 text-red-700 cursor-default'
            else style = 'border-gray-100 bg-gray-50/60 text-gray-400 cursor-default'
          }
          if (shaking === i) anim = 'animate-shake'
          return (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={locked}
              onAnimationEnd={() => setShaking(null)}
              className={`text-left px-4 py-3 rounded-xl border text-sm transition-all active:scale-[0.99] ${style} ${anim}`}
            >
              <span className="text-xs font-bold mr-2 opacity-40">{String.fromCharCode(65 + i)}.</span>
              {opt}
              {locked && i === answer && <span className="ml-2 text-green-500">✓</span>}
              {locked && i === selected && i !== answer && <span className="ml-2 text-red-400">✗</span>}
            </button>
          )
        })}
      </div>
      {locked && explanation && (
        <p className="mt-3 text-xs text-gray-500 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-100 animate-slide-up">
          💡 {explanation}
        </p>
      )}
    </div>
  )
}

function QuizFill({ prompt, answer, hint, onAnswer }: {
  prompt: string; answer: string; hint?: string; onAnswer: (correct: boolean) => void
}) {
  const [input, setInput] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [shaking, setShaking] = useState(false)
  const isCorrect = normalize(input) === normalize(answer)

  function submit() {
    if (!input.trim() || submitted) return
    setSubmitted(true)
    if (!isCorrect) setShaking(true)
    onAnswer(isCorrect)
  }

  return (
    <div>
      <p className="text-base font-medium text-gray-800 mb-4 leading-relaxed">{prompt}</p>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          disabled={submitted}
          autoFocus
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          onAnimationEnd={() => setShaking(false)}
          placeholder="Type your answer…"
          className={`flex-1 min-w-0 px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
            submitted
              ? isCorrect
                ? 'border-green-400 bg-green-50 text-green-800 animate-pop'
                : 'border-red-300 bg-red-50 text-red-700'
              : 'border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-white text-gray-700'
          } ${shaking ? 'animate-shake' : ''}`}
        />
        {!submitted && (
          <button
            onClick={submit}
            disabled={!input.trim()}
            className="px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
          >
            Check
          </button>
        )}
      </div>
      {submitted && (
        <p className={`mt-2 text-sm font-medium animate-slide-up ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
          {isCorrect ? '✓ Correct!' : <> ✗ Correct answer: <span className="font-bold">{answer}</span></>}
        </p>
      )}
      {hint && !submitted && (
        <div className="mt-2">
          {showHint
            ? <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg inline-block">💡 {hint}</p>
            : <button onClick={() => setShowHint(true)} className="text-xs text-gray-400 hover:text-blue-500 transition-colors">Show hint</button>}
        </div>
      )}
    </div>
  )
}

// ── Step dots ────────────────────────────────────────────────────────────────

function StepDots({ total, current, answers }: { total: number; current: number; answers: boolean[] }) {
  // For large quizzes, show a segmented bar; for small ones show dots
  if (total > 12) {
    return (
      <div className="flex gap-0.5 w-full">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`flex-1 h-1.5 rounded-full transition-all ${
              i < answers.length
                ? answers[i] ? 'bg-green-400' : 'bg-red-400'
                : i === current ? 'bg-blue-400' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="flex gap-1.5 flex-wrap">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`w-2.5 h-2.5 rounded-full transition-all ${
            i < answers.length
              ? answers[i] ? 'bg-green-400' : 'bg-red-400'
              : i === current ? 'bg-blue-500 scale-125' : 'bg-gray-200'
          }`}
        />
      ))}
    </div>
  )
}

// ── Quiz page ────────────────────────────────────────────────────────────────

type QuizExercise = Extract<Exercise, { type: 'mcq' | 'fill' }>

export default function QuizPage() {
  const { levelId, moduleId } = useParams()
  const { completeModule, progress } = useProgress()

  const level = curriculum.find((l) => l.id === levelId)
  const mod = level?.modules.find((m) => m.id === moduleId)

  const questions: QuizExercise[] = (mod?.lessons ?? []).flatMap((l) =>
    l.exercises.filter((e): e is QuizExercise => e.type === 'mcq' || e.type === 'fill')
  )

  const [current, setCurrent] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [lastCorrect, setLastCorrect] = useState(false)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [done, setDone] = useState(false)
  const [finalScore, setFinalScore] = useState(0)
  const [finalCorrect, setFinalCorrect] = useState(0)
  const [firstPass, setFirstPass] = useState(false)

  const handleAnswer = useCallback((correct: boolean) => {
    setAnswered(true)
    setLastCorrect(correct)
  }, [])

  function handleNext() {
    const newAnswers = [...answers, lastCorrect]
    setAnswers(newAnswers)
    if (current + 1 >= questions.length) {
      const total = newAnswers.filter(Boolean).length
      const score = Math.round((total / questions.length) * 100)
      setFinalCorrect(total)
      setFinalScore(score)
      setDone(true)
      if (score >= 70) {
        if (!alreadyPassed) setFirstPass(true)
        completeModule(mod!.id, score)
      }
    } else {
      setCurrent((c) => c + 1)
      setAnswered(false)
    }
  }

  if (!level || !mod) return <div className="p-8 text-red-500">Module not found.</div>

  if (questions.length === 0) return (
    <div className="p-8 text-gray-500">
      No quiz questions.{' '}
      <Link to={`/level/${levelId}/module/${moduleId}`} className="text-blue-600 underline">Back</Link>
    </div>
  )

  const isA1 = level.id === 'a1'
  const gradient = isA1 ? 'from-blue-600 to-indigo-600' : 'from-emerald-500 to-green-600'
  const accentBg = isA1 ? 'bg-blue-600' : 'bg-emerald-500'
  const prevScore = progress.quizScores[mod.id]
  const alreadyPassed = progress.completedModules.includes(mod.id)

  // ── Results ────────────────────────────────────────────────────────────────
  if (done) {
    const passed = finalScore >= 70
    const nextModIdx = level.modules.findIndex((m) => m.id === mod.id) + 1
    const nextMod = level.modules[nextModIdx]

    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Confetti active={firstPass} />
        <AppHeader breadcrumbs={[
          { label: level.id.toUpperCase(), to: `/level/${level.id}` },
          { label: mod.theme, to: `/level/${levelId}/module/${moduleId}` },
          { label: 'Quiz' },
        ]} />
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-6 sm:p-8 max-w-md w-full text-center animate-slide-up">
            <div className="text-5xl mb-4">{passed ? (firstPass ? '🏆' : '🎉') : '📚'}</div>
            {firstPass && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold mb-3 animate-pop">
                🌟 First time passing!
              </div>
            )}
            <h2 className="text-2xl font-display font-bold text-gray-800 mb-1">
              {passed ? 'Module passed!' : 'Not quite yet'}
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              {passed
                ? 'Great work — module marked complete.'
                : 'Score 70%+ to pass. Give it another try!'}
            </p>

            {/* Score card */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-6">
              <p className="text-5xl font-display font-bold text-gray-800 mb-1">{finalScore}%</p>
              <p className="text-sm text-gray-400">{finalCorrect} / {questions.length} correct</p>

              {/* Segmented answer review */}
              <div className="flex gap-1 mt-4 justify-center">
                {answers.map((a, i) => (
                  <div
                    key={i}
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white ${a ? 'bg-green-400' : 'bg-red-400'}`}
                  >
                    {a ? '✓' : '✗'}
                  </div>
                ))}
              </div>

              <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${passed ? 'bg-green-500' : 'bg-red-400'}`}
                  style={{ width: `${finalScore}%` }}
                />
              </div>
              <div className="flex justify-between mt-1 text-xs text-gray-400">
                <span>0%</span>
                <span className="font-medium">Pass: 70%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {!passed && (
                <button
                  onClick={() => { setCurrent(0); setAnswered(false); setAnswers([]); setDone(false); setFirstPass(false) }}
                  className={`w-full py-3 rounded-xl ${accentBg} text-white font-bold hover:opacity-90 transition-all shadow-sm active:scale-[0.98]`}
                >
                  Try again
                </button>
              )}
              {passed && nextMod && (
                <Link
                  to={`/level/${levelId}/module/${nextMod.id}`}
                  className={`w-full py-3 rounded-xl ${accentBg} text-white font-bold text-center hover:opacity-90 transition-opacity shadow-sm`}
                >
                  Next module →
                </Link>
              )}
              <Link
                to={`/level/${levelId}/module/${moduleId}`}
                className="w-full py-3 rounded-xl bg-gray-100 text-gray-700 font-bold text-center hover:bg-gray-200 transition-colors"
              >
                Back to module
              </Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  // ── Question screen ────────────────────────────────────────────────────────
  const q = questions[current]

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppHeader breadcrumbs={[
        { label: level.id.toUpperCase(), to: `/level/${level.id}` },
        { label: mod.theme, to: `/level/${levelId}/module/${moduleId}` },
        { label: 'Quiz' },
      ]} />

      {/* Progress hero */}
      <div className={`bg-gradient-to-r ${gradient} text-white px-6 py-5`}>
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-display italic font-semibold text-white/90">{mod.theme}</p>
            <div className="flex items-center gap-2">
              {prevScore !== undefined && (
                <span className="text-xs text-white/60">Best: {prevScore}%{alreadyPassed ? ' ✓' : ''}</span>
              )}
              <Link to={`/level/${levelId}/module/${moduleId}`} className="text-white/60 hover:text-white text-sm transition-colors">
                ✕
              </Link>
            </div>
          </div>
          <StepDots total={questions.length} current={current} answers={answers} />
          <p className="text-xs text-white/60 mt-2">{current + 1} of {questions.length}</p>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center px-4 sm:px-6 py-8 animate-fade-in">
        <div className="w-full max-w-xl">
          {/* Question card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 animate-fade-in" key={current}>
            <span className={`inline-block text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mb-4 ${
              q.type === 'mcq' ? 'bg-purple-50 text-purple-600' : 'bg-sky-50 text-sky-600'
            }`}>
              {q.type === 'mcq' ? 'Multiple choice' : 'Fill in the blank'}
            </span>

            {q.type === 'mcq' && (
              <QuizMCQ key={current} question={q.question} options={q.options} answer={q.answer} explanation={q.explanation} onAnswer={handleAnswer} />
            )}
            {q.type === 'fill' && (
              <QuizFill key={current} prompt={q.prompt} answer={q.answer} hint={q.hint} onAnswer={handleAnswer} />
            )}
          </div>

          {/* Feedback + next */}
          {answered && (
            <div className="mt-4 space-y-3 animate-slide-up">
              <div className={`rounded-xl px-4 py-3 text-sm font-semibold border ${
                lastCorrect
                  ? 'bg-green-50 text-green-700 border-green-200'
                  : 'bg-red-50 text-red-700 border-red-200'
              }`}>
                {lastCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </div>
              <button
                onClick={handleNext}
                className={`w-full py-3 rounded-xl ${accentBg} text-white font-bold hover:opacity-90 transition-all shadow-sm active:scale-[0.98]`}
              >
                {current + 1 >= questions.length ? 'See results →' : 'Next question →'}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
