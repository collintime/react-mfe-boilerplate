import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <div>
      <h2>About Page</h2>
      <p>This is the about page!!!!</p>
      <Link to="/">Go Home</Link>
    </div>
  )
}

