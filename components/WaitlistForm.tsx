'use client'

import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    const { error } = await supabase
      .from('waitlist')
      .insert({ email: email.toLowerCase().trim(), source: 'myfinbox.co' })

    if (error) {
      if (error.code === '23505') {
        // Duplicate — treat as success
        setStatus('success')
      } else {
        setErrorMsg('Something went wrong. Please try again.')
        setStatus('error')
      }
      return
    }

    setStatus('success')
    setEmail('')
  }

  if (status === 'success') {
    return (
      <div className="flex items-center gap-3 px-5 py-4 rounded-xl" style={{ background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
        <svg className="w-5 h-5 shrink-0" style={{ color: '#16a34a' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <p className="text-sm font-semibold" style={{ color: '#15803d' }}>
          You're on the list! We'll be in touch soon.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="flex-1 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
        style={{ border: '1.5px solid #e8e6e1', background: '#ffffff', color: '#1c1917' }}
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-6 py-3 rounded-xl text-sm font-semibold text-white whitespace-nowrap disabled:opacity-60 transition-all hover:opacity-90"
        style={{ background: '#EA580C' }}
      >
        {status === 'loading' ? 'Joining…' : 'Join Waitlist'}
      </button>
      {status === 'error' && (
        <p className="text-sm text-red-600 sm:col-span-2">{errorMsg}</p>
      )}
    </form>
  )
}
