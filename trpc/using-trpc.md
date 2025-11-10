# Using TRPC

## Using TRPC in server-side

```ts
import { caller } from '@/trpc/server'

export default async function Home() {
  const users = await caller.getUsers()
  console.log(JSON.stringify({ users }))


```

## Using TRPC in client side

```ts
'use client'
import { useTRPC } from '@/trpc/client'
import { useQuery } from '@tanstack/react-query'
const trpc = useTRPC()
const { data: users } = useQuery(trpc.getUsers.queryOptions())
console.log(JSON.stringify({ users }))
```

## Using TRPC in server-client side

```ts





import {getQueryClient} from '@/trpc/server'
import {ClientComponent} from './clientComponent'
import {dehydrate,HydrationBoundary} from '@tanstack/react-query'

const page = async ()=>{

const queryClient = getQueryClient();

void queryClient.prefetchQuery(trpc.getUsers.queryOptions())

return(
<HydrationBoundary state={dehydrate(queryClient)}>
<Suspense fallback={loading}> // If We used useSuspenseQuery
   <ClientComponent/>
</Suspense>
</HydrationBoundary>
)
}

now in ClientComponent

const ClientComponent = () => {
const trpc = useTrpc()
// const {data:users} = useQuery(trpc.getUSers.queryOptions()) 
const {data:users} = useSuspenseQuery(trpc.getUSers.queryOptions()) 
  return (
    <div>{json.stringify(users)}</div>
  )
}

export default ClientComponent

```
