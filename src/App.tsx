import { Routes, Route } from 'react-router'

import MainLayout from './components/layout/MainLayout'

import HomePage from './pages/HomePage'
import PrehistoryPage from './pages/PrehistoryPage'
import PrehistoryPeriodPage from './pages/PrehistoryPeriodPage'
import AncientCivilisationsPage from './pages/AncientCivilisationsPage'
import CivilisationDetailPage from './pages/CivilisationDetailPage'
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
        <Route path="ancient-civilisations" >
          <Route index element={<AncientCivilisationsPage />} />
          <Route path=":civilisationSlug" element={<CivilisationDetailPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes >
  )
}

export default App