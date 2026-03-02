'use client'
// components/auth/LoginForm.tsx
// ─────────────────────────────────────────────────────────────
// Drop-in auth component. Supports:
//   • Email + Password (sign-in & sign-up toggle)
//   • OAuth: GitHub, Google
// Styled with Tailwind CSS (no extra deps).
// ─────────────────────────────────────────────────────────────

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

type AuthMode = 'sign_in' | 'sign_up'

export default function LoginForm() {
  const router = useRouter()

  const [mode, setMode]           = useState<AuthMode>('sign_in')
  const [email, setEmail]         = useState('')
  const [password, setPassword]   = useState('')
  const [displayName, setDisplayName] = useState('')
  const [role, setRole]           = useState<'builder' | 'business'>('builder')
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState<string | null>(null)
  const [success, setSuccess]     = useState<string | null>(null)

  // ── Email / Password ─────────────────────────────────────
  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setLoading(true)

    try {
      if (mode === 'sign_up') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            // This metadata is read by the handle_new_user() DB trigger
            data: { display_name: displayName, role },
          },
        })
        if (error) throw error
        setSuccess('Check your inbox to confirm your email, then sign in.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        router.push('/marketplace')
        router.refresh()
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  // ── OAuth ─────────────────────────────────────────────────
  const handleOAuth = async (provider: 'github' | 'google') => {
    setError(null)
    setLoading(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
    if (error) setError(error.message)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            {mode === 'sign_in' ? 'Welcome back' : 'Create account'}
          </h1>
          <p className="mt-2 text-zinc-400 text-sm">
            {mode === 'sign_in'
              ? 'Sign in to your Agent Marketplace account.'
              : 'Join the marketplace as a builder or business.'}
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">

          {/* OAuth Buttons */}
          <div className="flex flex-col gap-3 mb-6">
            <OAuthButton
              icon={<GithubIcon />}
              label="Continue with GitHub"
              onClick={() => handleOAuth('github')}
              disabled={loading}
            />
            <OAuthButton
              icon={<GoogleIcon />}
              label="Continue with Google"
              onClick={() => handleOAuth('google')}
              disabled={loading}
            />
          </div>

          <Divider />

          {/* Email / Password Form */}
          <form onSubmit={handleEmailAuth} className="flex flex-col gap-4 mt-6">

            {mode === 'sign_up' && (
              <>
                <Field
                  label="Display name"
                  type="text"
                  value={displayName}
                  onChange={setDisplayName}
                  placeholder="Ada Lovelace"
                  required
                />
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    I am a…
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['builder', 'business'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`rounded-lg py-2 text-sm font-medium capitalize border transition-colors
                          ${role === r
                            ? 'bg-indigo-600 border-indigo-500 text-white'
                            : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-zinc-500'
                          }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <Field
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="you@example.com"
              required
            />

            <Field
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder={mode === 'sign_up' ? 'Min. 8 characters' : '••••••••'}
              required
            />

            {/* Feedback */}
            {error   && <p className="text-red-400 text-sm rounded-lg bg-red-950/40 border border-red-900 px-3 py-2">{error}</p>}
            {success && <p className="text-green-400 text-sm rounded-lg bg-green-950/40 border border-green-900 px-3 py-2">{success}</p>}

            <button
              type="submit"
              disabled={loading}
              className="mt-1 w-full rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50
                         py-2.5 text-sm font-semibold text-white transition-colors"
            >
              {loading ? 'Loading…' : mode === 'sign_in' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          {/* Toggle */}
          <p className="mt-5 text-center text-sm text-zinc-500">
            {mode === 'sign_in' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => { setMode(mode === 'sign_in' ? 'sign_up' : 'sign_in'); setError(null); setSuccess(null) }}
              className="text-indigo-400 hover:text-indigo-300 font-medium"
            >
              {mode === 'sign_in' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

// ── Sub-components ────────────────────────────────────────────

function Field({
  label, type, value, onChange, placeholder, required,
}: {
  label: string; type: string; value: string
  onChange: (v: string) => void; placeholder?: string; required?: boolean
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-400 mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2.5 text-sm
                   text-white placeholder-zinc-500 outline-none ring-0
                   focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
      />
    </div>
  )
}

function OAuthButton({
  icon, label, onClick, disabled,
}: {
  icon: React.ReactNode; label: string; onClick: () => void; disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center gap-2.5 w-full rounded-lg border
                 border-zinc-700 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50
                 py-2.5 text-sm font-medium text-zinc-200 transition-colors"
    >
      {icon}
      {label}
    </button>
  )
}

function Divider() {
  return (
    <div className="flex items-center gap-3 text-zinc-600 text-xs">
      <div className="flex-1 h-px bg-zinc-800" />
      <span>or continue with email</span>
      <div className="flex-1 h-px bg-zinc-800" />
    </div>
  )
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57
               0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695
               -.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305
               3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385
               1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405
               s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23
               1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22
               0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}