import { Routes, Route } from 'react-router'

import Navbar from './components/layout/Navbar'
import HomePage from './pages/HomePage'
import PrehistoryPage from './pages/PrehistoryPage'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/prehistory" element={<PrehistoryPage />} />
      </Routes>
    </>
  )
}

export default App