import { UserIcon } from 'lucide-react'

import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/features/auth/auth-context'

function AppHeader() {
  const { user, signOut } = useAuth()

  return (
    <header className="flex h-16 items-center gap-6 border-b px-6">
      <Logo />

      <nav>
        <Button variant="secondary">Meus clientes</Button>
      </nav>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="ml-auto h-auto py-1.5">
            <UserIcon data-icon="inline-start" className="size-6" />
            <span className="flex flex-col items-start leading-tight">
              <span className="font-semibold">{user?.name}</span>
              <span className="font-normal text-muted-foreground">
                {user?.email}
              </span>
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{user?.email}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem disabled>Minha conta</DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={signOut}>
              Sair
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}

export { AppHeader }
