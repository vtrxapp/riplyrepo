import ReactDOM from 'react-dom/client'
import { ClerkProvider } from '@clerk/clerk-react'
import './index.css'
import App from './App.jsx'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
const isDemo = import.meta.env.VITE_DEMO_MODE === 'true'

const root = ReactDOM.createRoot(document.getElementById('root'))

// Demo builds skip ClerkProvider entirely — the demo's clerkShim hooks
// never read Clerk's React context, and there's no publishable key to give
// a real provider in a secretless portfolio deployment.
if (isDemo) {
  root.render(<App />)
} else {
  root.render(
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  )
}