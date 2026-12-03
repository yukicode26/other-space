
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { WebsiteApp } from './website/WebsiteApp'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WebsiteApp />
  </StrictMode>,
)
