import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { initAnalytics } from './lib'
import './index.css'

const root = document.getElementById('root')
initAnalytics()

createRoot(root).render(
  <StrictMode>
    <App page={root.dataset.page} />
  </StrictMode>,
)
