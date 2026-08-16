import { Logo } from '@/components/logo'
import { Card, CardContent } from '@/components/ui/card'

import { LoginForm } from './login-form'

function LoginPage() {
  return (
    <main className="flex min-h-svh items-center justify-center px-4">
      <Card className="w-full max-w-[375px] [--card-spacing:--spacing(8)]">
        <CardContent className="flex flex-col gap-8">
          <Logo className="mx-auto" />
          <LoginForm />
        </CardContent>
      </Card>
    </main>
  )
}

export { LoginPage }
