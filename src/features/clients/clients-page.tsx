import { UsersIcon } from 'lucide-react'

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

import { AppHeader } from './app-header'

/**
 * Placeholder so the sign-in flow has somewhere to land. The real list —
 * search, table and the add/detail/edit/remove screens — comes later.
 */
function ClientsPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader />

      <main className="flex flex-1 flex-col gap-6 px-6 py-8">
        <h1 className="font-heading text-2xl font-bold">Meus clientes</h1>

        <Empty className="flex-1">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <UsersIcon />
            </EmptyMedia>
            <EmptyTitle>Tela em construção</EmptyTitle>
            <EmptyDescription>
              A relação de clientes ainda será implementada.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </main>
    </div>
  )
}

export { ClientsPage }
