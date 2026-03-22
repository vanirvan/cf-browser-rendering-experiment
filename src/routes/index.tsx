import { InputCard } from '#/components/features/landing-page/input-card'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className="w-full min-w-svw h-full min-h-svh flex items-center justify-center">
      <div className="mx-auto w-full max-w-2xl">
        <InputCard />
      </div>
    </main>
  )
}
