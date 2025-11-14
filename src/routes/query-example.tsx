import { createFileRoute, Link } from '@tanstack/react-router'
import { useAtom } from 'jotai'
import { useQuery } from '@tanstack/react-query'
import { countAtom } from '../atoms'

export const Route = createFileRoute('/query-example')({
  component: QueryExample,
})

function QueryExample() {
  const [count, setCount] = useAtom(countAtom)

  // Example TanStack Query usage
  const { data, isLoading, error } = useQuery({
    queryKey: ['example'],
    queryFn: async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return { message: 'Hello from TanStack Query!' }
    },
  })

  return (
    <div>
      <h2>Query Example Page</h2>
      <p>This demonstrates TanStack Query + Jotai integration.</p>
      
      <div style={{ marginTop: '20px' }}>
        <h3>Jotai Counter: {count}</h3>
        <button onClick={() => setCount((c) => c + 1)}>Increment</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>TanStack Query:</h3>
        {isLoading && <p>Loading...</p>}
        {error && <p style={{ color: 'red' }}>Error: {String(error)}</p>}
        {data && <p>{data.message}</p>}
      </div>

      <div style={{ marginTop: '20px' }}>
        <Link to="/">Go Home</Link>
      </div>
    </div>
  )
}

