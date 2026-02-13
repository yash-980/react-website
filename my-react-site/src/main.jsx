import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css"; 
import './index.css'
import { ClerkProvider } from '@clerk/clerk-react'
import App from './App.jsx'
// To Use Clerk In Website Wrap ur App In ClerkProvider
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY }
    >
    <App />
    </ClerkProvider>
  </StrictMode>,
)
