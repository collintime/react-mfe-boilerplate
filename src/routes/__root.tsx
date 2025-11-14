import { createRootRoute, Outlet, Link } from '@tanstack/react-router'

const RootLayout = () => (
  <div style={{ padding: '20px' }}>
    <h1>React Thing - Single-SPA App</h1>
    <nav style={{ marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
      <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
      <Link to="/about" style={{ marginRight: '10px' }}>About</Link>
      <Link to="/query-example">Query Example</Link>
    </nav>
    <Outlet />
  </div>
)

export const Route = createRootRoute({
  component: RootLayout,
})

