// routes/_authenticated/test.tsx
import { createFileRoute } from '@tanstack/react-router'
import { useList } from '@refinedev/core'

export const Route = createFileRoute('/_authenticated/test/')({
  component: TestPage,
})

function TestPage() {
  const { data, isLoading, error } = useList({
    resource: 'users',
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div>
      <h1>Refine Users</h1>
      <ul>
        {data?.data?.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  )
}
