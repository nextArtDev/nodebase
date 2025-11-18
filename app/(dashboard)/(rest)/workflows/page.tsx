import { WorkflowsList } from '@/app/features/workflows/components/workflows'
import { prefetchWorkflows } from '@/app/features/workflows/server/prefetch'
import { requireAuth } from '@/lib/auth-utils'
import { HydrateClient } from '@/trpc/server'
import { Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
type Props = {
  // searchParams: Promise<SearchParams>
  searchParams: unknown
}

const Page = async ({ searchParams }: Props) => {
  await requireAuth()
  prefetchWorkflows()
  return (
    <HydrateClient>
      <ErrorBoundary fallback={<p>Error!</p>}>
        <Suspense fallback={<p>loading...</p>}>
          <WorkflowsList />
        </Suspense>
      </ErrorBoundary>
    </HydrateClient>
  )
}

export default Page
