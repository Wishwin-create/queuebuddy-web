import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Business from './pages/Business'
import './index.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/q/:slug" element={<Business />} />
      <Route path="*" element={<main>Scan a business QR code to join a queue.</main>} />
    </Routes>
  </BrowserRouter>,
)