import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Business from './pages/Business'
import './index.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/q/:slug" element={<Business />} />
      <Route path="*" element={<Home />} />
    </Routes>
  </BrowserRouter>,
)