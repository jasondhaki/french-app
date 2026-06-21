import { useState } from 'react'
import type { Exercise } from '../../data/curriculum'
import { MCQExercise } from './MCQExercise'
import { FillExercise } from './FillExercise'
import { FlashcardExercise } from './FlashcardExercise'

type Props = {
  exercises: Exercise[]
  accentColor: 'blue' | 'green'
  lessonId: string
}

const typeBadge: Record<Exercise['type'], string> = {
  mcq: 'bg-purple-50 text-purple-600 border border-purple-100',
  fill: 'bg-sky-50 text-sky-600 border border-sky-100',
  flashcard: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
}

const typeLabel: Record<Exercise['type'], string> = {
  mcq: 'Multiple choice',
  fill: 'Fill in the blank',
  flashcard: 'Flashcard',
}

export function ExerciseBlock({ exercises, accentColor, lessonId }: Props) {
  const [open, setOpen] = useState(false)

  const mcqCount = exercises.filter((e) => e.type === 'mcq').length
  const fillCount = exercises.filter((e) => e.type === 'fill').length
  const flashCount = exercises.filter((e) => e.type === 'flashcard').length

  const gradientFrom = accentColor === 'blue' ? 'from-blue-600' : 'from-emerald-500'
  const gradientTo = accentColor === 'blue' ? 'to-indigo-600' : 'to-green-600'
  const hoverFrom = accentColor === 'blue' ? 'hover:from-blue-700' : 'hover:from-emerald-600'
  const hoverTo = accentColor === 'blue' ? 'hover:to-indigo-700' : 'hover:to-green-700'

  const questionExercises = exercises
    .map((e, i) => ({ ex: e, origIdx: i }))
    .filter(({ ex }) => ex.type !== 'flashcard')

  const flashcards = exercises
    .map((e, i) => ({ ex: e, origIdx: i }))
    .filter(({ ex }) => ex.type === 'flashcard')

  return (
    <div className="mt-5 pt-5 border-t border-gray-100">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-gradient-to-r ${gradientFrom} ${gradientTo} ${hoverFrom} ${hoverTo} text-white transition-all shadow-sm hover:shadow-md active:scale-[0.99]`}
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold tracking-tight">Practice exercises</span>
          <div className="flex gap-1.5">
            {mcqCount > 0 && (
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                {mcqCount} MCQ
              </span>
            )}
            {fillCount > 0 && (
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                {fillCount} Fill
              </span>
            )}
            {flashCount > 0 && (
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                {flashCount} Card{flashCount > 1 ? 's' : ''}
              </span>
            )}
          </div>
        </div>
        <span
          className="text-white/80 transition-transform duration-300 text-lg leading-none"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          ⌄
        </span>
      </button>

      {open && (
        <div className="mt-4 space-y-4 animate-slide-up">
          {/* MCQ + Fill */}
          {questionExercises.map(({ ex, origIdx }) => (
            <div key={origIdx} className="bg-gray-50/80 rounded-2xl p-5 border border-gray-100">
              <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${typeBadge[ex.type]}`}>
                {typeLabel[ex.type]}
              </span>
              {ex.type === 'mcq' && (
                <MCQExercise
                  question={ex.question}
                  options={ex.options}
                  answer={ex.answer}
                  explanation={ex.explanation}
                />
              )}
              {ex.type === 'fill' && (
                <FillExercise
                  prompt={ex.prompt}
                  answer={ex.answer}
                  hint={ex.hint}
                />
              )}
            </div>
          ))}

          {/* Flashcards */}
          {flashcards.length > 0 && (
            <div>
              <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${typeBadge['flashcard']}`}>
                Flashcards
              </span>
              <div className="grid gap-4 sm:grid-cols-2">
                {flashcards.map(({ ex, origIdx }) => {
                  if (ex.type !== 'flashcard') return null
                  return (
                    <FlashcardExercise
                      key={origIdx}
                      fr={ex.fr}
                      en={ex.en}
                      storageKey={`${lessonId}-${origIdx}`}
                    />
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
