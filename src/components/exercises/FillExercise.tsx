import { useState } from 'react'
import { normalize } from '../../utils/normalize'

type Props = {
  prompt: string
  answer: string
  hint?: string
}

export function FillExercise({ prompt, answer, hint }: Props) {
  const [input, setInput] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [shaking, setShaking] = useState(false)

  const isCorrect = normalize(input) === normalize(answer)

  function handleSubmit() {
    if (!input.trim()) return
    setSubmitted(true)
    if (!isCorrect) setShaking(true)
  }

  function handleReset() {
    setInput('')
    setSubmitted(false)
    setShowHint(false)
    setShaking(false)
  }

  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-3.5 leading-relaxed">{prompt}</p>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          disabled={submitted}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !submitted && handleSubmit()}
          onAnimationEnd={() => setShaking(false)}
          placeholder="Type your answer…"
          className={`flex-1 min-w-0 px-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
            submitted
              ? isCorrect
                ? 'border-green-400 bg-green-50 text-green-800 font-medium animate-pop'
                : 'border-red-300 bg-red-50 text-red-700'
              : 'border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-white text-gray-700 placeholder:text-gray-300'
          } ${shaking ? 'animate-shake' : ''}`}
        />
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={!input.trim()}
            className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md active:scale-[0.98] shrink-0"
          >
            Check
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm font-bold hover:bg-gray-200 transition-colors active:scale-[0.98] shrink-0"
          >
            Retry
          </button>
        )}
      </div>

      {submitted && (
        <p className={`mt-2 text-sm font-semibold animate-slide-up ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
          {isCorrect
            ? '✓ Correct!'
            : <> ✗ Correct answer: <span className="font-display italic">{answer}</span></>}
        </p>
      )}

      {hint && !submitted && (
        <div className="mt-2">
          {showHint ? (
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg inline-block">
              💡 {hint}
            </p>
          ) : (
            <button
              onClick={() => setShowHint(true)}
              className="text-xs text-gray-400 hover:text-blue-500 transition-colors underline underline-offset-2"
            >
              Show hint
            </button>
          )}
        </div>
      )}
    </div>
  )
}
