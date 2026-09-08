import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { WalletModalProvider } from './context/WalletModalContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <WalletModalProvider>
        <App />
      </WalletModalProvider>
    </BrowserRouter>
  </StrictMode>,
)
