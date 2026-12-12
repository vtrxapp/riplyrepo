// ─────────────────────────────────────────────────────────────
// Drop-in replacement for the handful of @clerk/clerk-react hooks this app
// uses. In demo mode (VITE_DEMO_MODE=true) every hook below returns a fixed
// "already signed in" identity instead of talking to Clerk, so the app's
// own auth-routing logic (which only checks isLoaded/isSignedIn/user) lands
// straight on the home screen with zero changes to that logic.
// ─────────────────────────────────────────────────────────────
import * as RealClerk from '@clerk/clerk-react'
import { DEMO_USER_ID } from './demoData'

const isDemo = import.meta.env.VITE_DEMO_MODE === 'true'

const demoUser = {
  id: DEMO_USER_ID,
  firstName: 'Nhamo',
  lastName: 'Masanganise',
  fullName: 'Nhamo Masanganise',
  username: 'nhamomasanganise',
  imageUrl: 'https://i.pravatar.cc/200?img=12',
  primaryEmailAddress: { emailAddress: 'nhamo.masanganise@riply.app' },
  emailAddresses: [{ emailAddress: 'nhamo.masanganise@riply.app' }],
}

const noop = async () => {}

function useUserDemo() {
  return { isLoaded: true, isSignedIn: true, user: demoUser }
}
function useAuthDemo() {
  return { isLoaded: true, isSignedIn: true, userId: DEMO_USER_ID, sessionId: 'demo-session', signOut: noop, getToken: async () => null }
}
function useClerkDemo() {
  return { signOut: noop, user: demoUser, session: { id: 'demo-session' } }
}
function useSignInDemo() {
  return { isLoaded: true, signIn: { create: noop, prepareFirstFactor: noop, attemptFirstFactor: noop }, setActive: noop }
}
function useSignUpDemo() {
  return { isLoaded: true, signUp: { create: noop, prepareEmailAddressVerification: noop, attemptEmailAddressVerification: noop }, setActive: noop }
}

export const useUser = isDemo ? useUserDemo : RealClerk.useUser
export const useAuth = isDemo ? useAuthDemo : RealClerk.useAuth
export const useClerk = isDemo ? useClerkDemo : RealClerk.useClerk
export const useSignIn = isDemo ? useSignInDemo : RealClerk.useSignIn
export const useSignUp = isDemo ? useSignUpDemo : RealClerk.useSignUp
