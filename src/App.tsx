import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import LevelOverview from './pages/LevelOverview'
import ModulePage from './pages/ModulePage'
import QuizPage from './pages/QuizPage'
import SettingsPage from './pages/SettingsPage'
import VocabReview from './pages/VocabReview'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/level/:levelId" element={<LevelOverview />} />
        <Route path="/level/:levelId/module/:moduleId" element={<ModulePage />} />
        <Route path="/level/:levelId/module/:moduleId/quiz" element={<QuizPage />} />
        <Route path="/vocab" element={<VocabReview />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </BrowserRouter>
  )
}
