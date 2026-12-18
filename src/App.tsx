import { Routes, Route } from 'react-router'

import MainLayout from './components/layout/MainLayout'

import HomePage from './pages/HomePage'
import PrehistoryPage from './pages/PrehistoryPage'
import PrehistoryPeriodPage from './pages/PrehistoryPeriodPage'
import HistoryPage from './pages/HistoryPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route index element={<HomePage />} />

        <Route path="prehistory">
          <Route index element={<PrehistoryPage />} />
          <Route path=":periodSlug" element={<PrehistoryPeriodPage />} />
        </Route>
        <Route path="/history" element={<HistoryPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes >
  )
}

export default App