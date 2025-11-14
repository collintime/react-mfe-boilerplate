import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div>
      <h2>Welcome Home!</h2>
      <p>This is a single-spa microfrontend with TanStack Router, Query, and Jotai.</p>
    </div>
  )
}

