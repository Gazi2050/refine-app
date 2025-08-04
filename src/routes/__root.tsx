// routes/__root.tsx
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { Refine } from '@refinedev/core'
import dataProvider from "@refinedev/simple-rest";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Toaster } from '@/components/ui/sonner'
import { NavigationProgress } from '@/components/navigation-progress'
import GeneralError from '@/features/errors/general-error'
import NotFoundError from '@/features/errors/not-found-error'

// your fake API
const API_URL = 'https://jsonplaceholder.typicode.com'

export const Route = createRootRouteWithContext<{
  queryClient: import('@tanstack/react-query').QueryClient
}>()({
  component: RootComponent,
  notFoundComponent: NotFoundError,
  errorComponent: GeneralError,
})

function RootComponent() {
  return (
    <Refine
      dataProvider={dataProvider(API_URL)}
      resources={[{ name: 'users' }]}
    >
      <NavigationProgress />
      <Outlet />
      <Toaster duration={50000} />
      {import.meta.env.MODE === 'development' && (
        <>
          <ReactQueryDevtools buttonPosition='bottom-left' />
          <TanStackRouterDevtools position='bottom-right' />
        </>
      )}
    </Refine>
  )
}
