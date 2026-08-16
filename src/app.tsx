import { BrowserRouter, Route, Routes } from 'react-router'

import { AuthProvider } from '@/features/auth/auth-provider'
import { LoginPage } from '@/features/auth/login-page'
import {
  GuestRoute,
  ProtectedRoute,
  RootRedirect,
} from '@/features/auth/route-guards'
import { ClientsPage } from '@/features/clients/clients-page'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<RootRedirect />} />

          <Route element={<GuestRoute />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/clients" element={<ClientsPage />} />
          </Route>

          <Route path="*" element={<RootRedirect />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export { App }
