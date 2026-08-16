import { CopyIcon, SearchIcon, Trash2Icon, UserIcon } from 'lucide-react'
import { toast } from 'sonner'

import { Logo } from '@/components/logo'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Spinner } from '@/components/ui/spinner'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <Separator />
      </div>
      {children}
    </section>
  )
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>
}

function App() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-12 px-6 py-12">
      <header className="flex flex-col gap-2">
        <Logo />
        <p className="text-sm text-muted-foreground">
          Showcase dos componentes base. Tema shadcn <code>radix-nova</code>,
          base color <code>gray</code>, somente light.
        </p>
      </header>

      <Section title="Button">
        <Row>
          <Button>Adicionar</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="outline">Cancelar</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="destructive">Excluir</Button>
        </Row>
        <Row>
          <Button size="sm">Pequeno</Button>
          <Button>Padrão</Button>
          <Button size="lg">Grande</Button>
          <Button size="icon" aria-label="Buscar">
            <SearchIcon />
          </Button>
        </Row>
        <Row>
          <Button>
            <SearchIcon data-icon="inline-start" />
            Com ícone
          </Button>
          <Button disabled>Desabilitado</Button>
          <Button disabled>
            <Spinner data-icon="inline-start" />
            Salvando
          </Button>
        </Row>
      </Section>

      <Section title="Badge">
        <Row>
          <Badge>Default</Badge>
          <Badge variant="secondary">Secundário</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destrutivo</Badge>
        </Row>
      </Section>

      <Section title="Field, Input e Textarea">
        <FieldGroup className="max-w-xl">
          <Field>
            <FieldLabel htmlFor="showcase-razao-social">
              Razão social
            </FieldLabel>
            <Input
              id="showcase-razao-social"
              placeholder="Empresa de Parafuso LTDA"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="showcase-cnpj">CNPJ</FieldLabel>
            <Input id="showcase-cnpj" defaultValue="24.958.769/0001-85" />
            <FieldDescription>Apenas o CNPJ da matriz.</FieldDescription>
          </Field>

          <Field data-invalid>
            <FieldLabel htmlFor="showcase-email">E-mail</FieldLabel>
            <Input
              id="showcase-email"
              defaultValue="empresa.parafuso"
              aria-invalid
            />
            <FieldError>Informe um e-mail válido.</FieldError>
          </Field>

          <Field data-disabled>
            <FieldLabel htmlFor="showcase-cep">CEP</FieldLabel>
            <Input id="showcase-cep" defaultValue="02248-045" disabled />
          </Field>

          <Field>
            <FieldLabel htmlFor="showcase-logradouro">Logradouro</FieldLabel>
            <Textarea
              id="showcase-logradouro"
              defaultValue="Travessa Capela do Alto Alegre"
            />
          </Field>

          <FieldSet>
            <FieldLegend>Endereço</FieldLegend>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="showcase-cidade">Cidade</FieldLabel>
                <Input id="showcase-cidade" defaultValue="São Paulo" />
              </Field>
              <Field>
                <FieldLabel htmlFor="showcase-estado">Estado</FieldLabel>
                <Input id="showcase-estado" defaultValue="SP" />
              </Field>
            </div>
          </FieldSet>
        </FieldGroup>
      </Section>

      <Section title="Table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Razão social</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>CNPJ</TableHead>
              <TableHead>Cidade</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Empresa de Parafuso LTDA</TableCell>
              <TableCell>(11) 2200-2424</TableCell>
              <TableCell>24.958.769/0001-85</TableCell>
              <TableCell>São Paulo</TableCell>
              <TableCell>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Excluir cliente"
                    >
                      <Trash2Icon />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Excluir cliente</TooltipContent>
                </Tooltip>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Metalúrgica Aurora S.A.</TableCell>
              <TableCell>(21) 3344-1010</TableCell>
              <TableCell>11.222.333/0001-44</TableCell>
              <TableCell>Rio de Janeiro</TableCell>
              <TableCell />
            </TableRow>
          </TableBody>
        </Table>
      </Section>

      <Section title="Dialog">
        <Row>
          <Dialog>
            <DialogTrigger asChild>
              <Button>Adicionar cliente</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar cliente</DialogTitle>
                <DialogDescription>
                  Preencha os dados cadastrais do cliente.
                </DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="dialog-razao-social">
                    Razão social
                  </FieldLabel>
                  <Input id="dialog-razao-social" />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="dialog-cidade">Cidade</FieldLabel>
                    <Input id="dialog-cidade" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="dialog-estado">Estado</FieldLabel>
                    <Input id="dialog-estado" />
                  </Field>
                </div>
              </FieldGroup>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancelar</Button>
                </DialogClose>
                <Button>Adicionar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>
      </Section>

      <Section title="AlertDialog">
        <Row>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Remover cliente</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Atenção!</AlertDialogTitle>
                <AlertDialogDescription>
                  Tem certeza que deseja excluir este cliente? Esta ação NÃO
                  poderá ser desfeita.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Não</AlertDialogCancel>
                <AlertDialogAction>Sim</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Row>
      </Section>

      <Section title="DropdownMenu">
        <Row>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <UserIcon data-icon="inline-start" />
                Company
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>example@email.com</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>Minha conta</DropdownMenuItem>
                <DropdownMenuItem variant="destructive">Sair</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </Row>
      </Section>

      <Section title="Card">
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Entrar</CardTitle>
            <CardDescription>Acesse sua carteira de clientes.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="card-email">E-mail</FieldLabel>
                <Input id="card-email" type="email" />
              </Field>
              <Field>
                <FieldLabel htmlFor="card-senha">Senha</FieldLabel>
                <Input id="card-senha" type="password" />
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Entrar</Button>
          </CardFooter>
        </Card>
      </Section>

      <Section title="Tooltip e Sonner">
        <Row>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Copiar CNPJ">
                <CopyIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Copiar CNPJ</TooltipContent>
          </Tooltip>
          <Button
            variant="outline"
            onClick={() => toast.success('CNPJ copiado.')}
          >
            Disparar toast de sucesso
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.error('Não foi possível salvar o cliente.')}
          >
            Disparar toast de erro
          </Button>
        </Row>
      </Section>

      <Section title="Skeleton e Spinner">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-4/5" />
          <Skeleton className="h-9 w-3/5" />
        </div>
        <Row>
          <Spinner />
          <Spinner className="size-6" />
          <Spinner className="size-8" />
        </Row>
      </Section>

      <Section title="Empty">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchIcon />
            </EmptyMedia>
            <EmptyTitle>Nenhum cliente encontrado</EmptyTitle>
            <EmptyDescription>
              Ajuste a busca ou cadastre o primeiro cliente da carteira.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Adicionar cliente</Button>
          </EmptyContent>
        </Empty>
      </Section>
    </main>
  )
}

export default App
