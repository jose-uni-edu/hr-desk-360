import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Uygulamanın başlangıç noktası: <App /> bileşenini sayfadaki #root kutusuna yerleştirir
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
