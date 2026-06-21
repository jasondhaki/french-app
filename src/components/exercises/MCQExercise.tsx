import { useState } from 'react'

type Props = {
  question: string
  options: string[]
  answer: number
  explanation?: string
}

export function MCQExercise({ question, options, answer, explanation }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [shaking, setShaking] = useState<number | null>(null)
  const locked = selected !== null
  const isCorrect = selected === answer

  function pick(i: number) {
    if (locked) return
    setSelected(i)
    if (i !== answer) setShaking(i)
  }

  const letterColors = ['bg-violet-100 text-violet-600', 'bg-sky-100 text-sky-600', 'bg-amber-100 text-amber-600', 'bg-rose-100 text-rose-600']

  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-3.5 leading-relaxed">{question}</p>
      <div className="grid gap-2">
        {options.map((opt, i) => {
          let rowStyle = 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/40 text-gray-700 cursor-pointer hover:shadow-sm'
          let animation = ''
          if (locked) {
            if (i === answer)
              rowStyle = 'border-green-300 bg-green-50 text-green-800 cursor-default animate-pop shadow-sm shadow-green-100'
            else if (i === selected)
              rowStyle = 'border-red-200 bg-red-50 text-red-700 cursor-default'
            else
              rowStyle = 'border-gray-100 bg-gray-50/60 text-gray-400 cursor-default'
          }
          if (shaking === i) animation = 'animate-shake'

          return (
            <button
              key={i}
              disabled={locked}
              onClick={() => pick(i)}
              onAnimationEnd={() => setShaking(null)}
              className={`text-left flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-sm transition-all ${rowStyle} ${animation}`}
            >
              <span className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors ${
                locked
                  ? i === answer ? 'bg-green-500 text-white'
                    : i === selected ? 'bg-red-400 text-white'
                    : 'bg-gray-100 text-gray-400'
                  : letterColors[i % letterColors.length]
              }`}>
                {locked && i === answer ? '✓' : locked && i === selected ? '✗' : String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{opt}</span>
            </button>
          )
        })}
      </div>

      {locked && (
        <div
          className={`mt-3 text-sm rounded-xl px-4 py-3 border animate-slide-up ${
            isCorrect
              ? 'bg-green-50 text-green-700 border-green-200'
              : 'bg-red-50 text-red-700 border-red-200'
          }`}
        >
          {isCorrect ? '✓ Correct!' : `✗ Correct answer: ${options[answer]}`}
          {explanation && <p className="text-xs opacity-70 mt-1 leading-relaxed">{explanation}</p>}
        </div>
      )}
    </div>
  )
}
