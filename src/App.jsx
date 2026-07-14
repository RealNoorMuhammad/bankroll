import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import PfpPage from './pages/PfpPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-svh bg-black text-zinc-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pfp" element={<PfpPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
