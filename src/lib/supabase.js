import { createClient } from '@supabase/supabase-js'
import { mockSupabase } from './mockSupabase'

const isDemo = import.meta.env.VITE_DEMO_MODE === 'true'

const supabaseUrl  = import.meta.env.VITE_SUPABASE_URL
const supabaseKey  = import.meta.env.VITE_SUPABASE_ANON_KEY

// Bridges Clerk's session JWT into every Supabase request via the
// `accessToken` client option, so the anon-key client resolves as the
// signed-in Clerk user for RLS (current_user_id() reads auth.jwt()->>'sub').
// window.Clerk is the browser SDK global set up by ClerkProvider in
// main.jsx — reading it here avoids threading a token through every one of
// this module's many existing call sites.
//
// In demo mode (VITE_DEMO_MODE=true) every call site above gets the
// in-memory mock client instead — same `supabase.from/rpc/channel/storage`
// surface, backed by hardcoded seed data, no network involved.
export const supabase = isDemo
  ? mockSupabase
  : createClient(supabaseUrl, supabaseKey, {
      accessToken: async () => {
        try {
          return (typeof window !== 'undefined' ? await window.Clerk?.session?.getToken() : null) ?? null
        } catch {
          return null
        }
      },
    })