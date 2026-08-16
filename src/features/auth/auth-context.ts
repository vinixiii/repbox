import { createContext, use } from 'react'

type User = {
  name: string
  email: string
}

type Credentials = {
  email: string
  password: string
}

type AuthContextValue = {
  user: User | null
  /** Resolves to `true` when the credentials are accepted. */
  signIn: (credentials: Credentials) => Promise<boolean>
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function useAuth() {
  const context = use(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider.')
  }

  return context
}

export { AuthContext, useAuth }
export type { Credentials, User }
