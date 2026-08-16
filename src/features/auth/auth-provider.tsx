import { useCallback, useMemo, useState } from 'react'

import { AuthContext, type Credentials, type User } from './auth-context'

/**
 * Placeholder credentials until a real login endpoint exists.
 * Anything else fails with "invalid credentials".
 */
const DEMO_EMAIL = 'example@email.com'
const DEMO_PASSWORD = '123456'

/** Fake network latency, so the submit button's loading state is visible. */
const FAKE_LATENCY_MS = 600

function AuthProvider({ children }: { children: React.ReactNode }) {
  // Session lives in memory only: a page reload signs the user out.
  const [user, setUser] = useState<User | null>(null)

  // The single seam to replace with a real request. The rest of the app only
  // knows about `user`, `signIn` and `signOut`.
  const signIn = useCallback(async ({ email, password }: Credentials) => {
    await new Promise((resolve) => setTimeout(resolve, FAKE_LATENCY_MS))

    if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      return false
    }

    setUser({ name: 'Company', email })
    return true
  }, [])

  const signOut = useCallback(() => setUser(null), [])

  const value = useMemo(
    () => ({ user, signIn, signOut }),
    [user, signIn, signOut],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}

export { AuthProvider }
