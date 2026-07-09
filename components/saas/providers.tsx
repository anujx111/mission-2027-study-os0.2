'use client'

import { createContext, useContext } from 'react'
import { ClerkProvider } from '@clerk/nextjs'
import type { SaasFlags } from '@/lib/saas-config'

const SaasFlagsContext = createContext<SaasFlags>({
  auth: false,
  sync: false,
  payments: false,
})

export function useSaasFlags(): SaasFlags {
  return useContext(SaasFlagsContext)
}

export function SaasProviders({
  flags,
  children,
}: {
  flags: SaasFlags
  children: React.ReactNode
}) {
  const content = (
    <SaasFlagsContext.Provider value={flags}>{children}</SaasFlagsContext.Provider>
  )

  if (!flags.auth) return content

  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: '#b45309',
          borderRadius: '0.5rem',
        },
      }}
    >
      {content}
    </ClerkProvider>
  )
}
