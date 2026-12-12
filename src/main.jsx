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
  // Riply is a phone app; viewed full-bleed in a desktop browser (the
  // expected way to show a portfolio piece) it just looks like a stretched
  // website. framing it in a phone shell here is CSS-only (.demo-phone in
  // index.css) and only kicks in above a width where a real phone
  // wouldn't be viewing this page, so the demo still renders full-screen
  // on an actual phone.
  root.render(
    <div className="demo-stage">
      <div className="demo-phone">
        <div className="demo-phone-screen">
          <App />
        </div>
      </div>
    </div>
  )
} else {
  root.render(
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  )
}