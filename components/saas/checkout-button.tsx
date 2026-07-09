'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSaasFlags } from '@/components/saas/providers'

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void }
  }
}

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true)
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export function CheckoutButton({
  planId,
  planName,
  highlighted = false,
}: {
  planId: string
  planName: string
  highlighted?: boolean
}) {
  const flags = useSaasFlags()
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const cls = highlighted
    ? 'w-full rounded-md bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60'
    : 'w-full rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60'

  if (!flags.payments) {
    return (
      <div>
        <Link href="/contact" className={`${cls} block text-center`}>
          Get {planName} — contact us
        </Link>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Online payments are being set up. Reach out and we&apos;ll onboard you manually.
        </p>
      </div>
    )
  }

  async function buy() {
    setStatus('loading')
    setMessage('')
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      })
      const data = (await res.json()) as {
        error?: string
        orderId?: string
        amount?: number
        currency?: string
        keyId?: string
        user?: { name?: string; email?: string }
      }
      if (!res.ok || !data.orderId) {
        throw new Error(data.error ?? 'Could not start checkout')
      }
      const ok = await loadRazorpay()
      if (!ok || !window.Razorpay) throw new Error('Could not load the payment window')

      const rzp = new window.Razorpay({
        key: data.keyId,
        order_id: data.orderId,
        amount: data.amount,
        currency: data.currency,
        name: 'Mission 2027 Study OS',
        description: `${planName} plan`,
        prefill: { name: data.user?.name ?? '', email: data.user?.email ?? '' },
        theme: { color: '#b45309' },
        handler: async (response: Record<string, string>) => {
          const verify = await fetch('/api/checkout/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...response, planId }),
          })
          if (verify.ok) {
            setStatus('success')
            setMessage('Payment successful — premium unlocked. Reloading…')
            setTimeout(() => window.location.reload(), 1500)
          } else {
            setStatus('error')
            setMessage('Payment received but verification failed. Contact support with your payment ID.')
          }
        },
      })
      rzp.open()
      setStatus('idle')
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  return (
    <div>
      <button type="button" onClick={buy} disabled={status === 'loading'} className={cls}>
        {status === 'loading' ? 'Starting checkout…' : `Get ${planName}`}
      </button>
      {message ? (
        <p
          role="status"
          className={`mt-2 text-center text-xs ${status === 'error' ? 'text-destructive' : 'text-muted-foreground'}`}
        >
          {message}
        </p>
      ) : null}
    </div>
  )
}
