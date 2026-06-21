import { useState } from 'react'

const STORAGE_KEY = 'french_progress'

export type FlashcardStatus = 'got-it' | 'review'

type ProgressData = {
  completedModules: string[]
  quizScores: Record<string, number>
  flashcardStatus: Record<string, FlashcardStatus>
}

const empty: ProgressData = {
  completedModules: [],
  quizScores: {},
  flashcardStatus: {},
}

function load(): ProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return empty
    return { ...empty, ...JSON.parse(raw) }
  } catch {
    return empty
  }
}

function persist(data: ProgressData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function useProgress() {
  const [data, setData] = useState<ProgressData>(load)

  function update(updater: (prev: ProgressData) => ProgressData) {
    setData((prev) => {
      const next = updater(prev)
      persist(next)
      return next
    })
  }

  return {
    progress: data,

    completeModule(moduleId: string, score: number) {
      update((p) => ({
        ...p,
        quizScores: { ...p.quizScores, [moduleId]: score },
        completedModules: p.completedModules.includes(moduleId)
          ? p.completedModules
          : [...p.completedModules, moduleId],
      }))
    },

    setFlashcard(key: string, status: FlashcardStatus | null) {
      update((p) => {
        const next = { ...p.flashcardStatus }
        if (status === null) delete next[key]
        else next[key] = status
        return { ...p, flashcardStatus: next }
      })
    },

    reset() {
      persist(empty)
      setData(empty)
    },
  }
}
