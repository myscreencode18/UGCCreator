import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ShortlistProvider } from './context/ShortlistContext.jsx'

createRoot(document.getElementById('root')).render(
  <ShortlistProvider> 
  <StrictMode>
    <App />
  </StrictMode>
  </ShortlistProvider>
)
