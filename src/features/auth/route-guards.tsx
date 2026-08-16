import { Navigate, Outlet } from 'react-router'

import { useAuth } from './auth-context'

/** Wraps routes that require a session. */
function ProtectedRoute() {
  const { user } = useAuth()

  return user ? <Outlet /> : <Navigate to="/login" replace />
}

/** Wraps routes that only make sense while signed out, such as `/login`. */
function GuestRoute() {
  const { user } = useAuth()

  return user ? <Navigate to="/clients" replace /> : <Outlet />
}

/** `/` always forwards somewhere: the app has no landing page of its own. */
function RootRedirect() {
  const { user } = useAuth()

  return <Navigate to={user ? '/clients' : '/login'} replace />
}

export { GuestRoute, ProtectedRoute, RootRedirect }
