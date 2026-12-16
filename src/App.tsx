import { Routes, Route } from 'react-router'

import Header from './components/layout/Header'
import HomePage from './pages/HomePage'
import PrehistoryPage from './pages/PrehistoryPage'
import HistoryPage from './pages/HistoryPage'

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
        <Route path="/prehistory" element={<PrehistoryPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </>
  )
}

export default App