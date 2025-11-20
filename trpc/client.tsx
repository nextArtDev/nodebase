'use client'
// ^-- to make sure we can mount the Provider from a server component
import type { QueryClient } from '@tanstack/react-query'
import { QueryClientProvider } from '@tanstack/react-query'
import { createTRPCClient, httpBatchLink } from '@trpc/client'
import { createTRPCContext } from '@trpc/tanstack-react-query'
import { useState } from 'react'
import { makeQueryClient } from './query-client'
import type { AppRouter } from './routers/_app'
import SuperJSON from 'superjson'
export const { TRPCProvider, useTRPC } = createTRPCContext<AppRouter>()
let browserQueryClient: QueryClient
function getQueryClient() {
  if (typeof window === 'undefined') {
    // Server: always make a new query client
    return makeQueryClient()
  }
  // Browser: make a new query client if we don't already have one
  // This is very important, so we don't re-make a new client if React
  // suspends during the initial render. This may not be needed if we
  // have a suspense boundary BELOW the creation of the query client
  if (!browserQueryClient) browserQueryClient = makeQueryClient()
  return browserQueryClient
}
function getUrl() {
  const base = (() => {
    if (typeof window !== 'undefined') return ''
    if (process.env.APP_URL) return `https://${process.env.APP_URL}`
    return 'http://localhost:3000'
  })()
  return `${base}/api/trpc`
}
export function TRPCReactProvider(
  props: Readonly<{
    children: React.ReactNode
  }>
) {
  // NOTE: Avoid useState when initializing the query client if you don't
  //       have a suspense boundary between this and the code that may
  //       suspend because React will throw away the client on the initial
  //       render if it suspends and there is no boundary
  const queryClient = getQueryClient()
  const [trpcClient] = useState(() =>
    createTRPCClient<AppRouter>({
      links: [
        httpBatchLink({
          transformer: SuperJSON, // <-- if you use a data transformer
          url: getUrl(),
        }),
      ],
    })
  )
  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        {props.children}
      </TRPCProvider>
    </QueryClientProvider>
  )
}

//Using TRPC in server-side
// import { caller } from '@/trpc/server'

// export default async function Home() {
//   const users = await caller.getUsers()
//   console.log(JSON.stringify({ users }))

//Using TRPC in client side

// 'use client'
// import { useTRPC } from '@/trpc/client'
// import { useQuery } from '@tanstack/react-query'
// const trpc = useTRPC()
// const { data: users } = useQuery(trpc.getUsers.queryOptions())
// console.log(JSON.stringify({ users }))

//Using TRPC in server-client side

// import {getQueryClient} from '@/trpc/server'
// import {ClientComponent} from './clientComponent'
//import {dehydrate,HydrationBoundary} from '@tanstack/react-query'

//const page = async ()=>{

// const queryClient = getQueryClient();

//void queryClient.prefetchQuery(trpc.getUsers.queryOptions())

// return(
//<HydrationBoundary state={dehydrate(queryClient)}>
//    <ClientComponent/>
// </HydrationBoundary>
//)
// }

// now in ClientComponent

// const ClientComponent = () => {
// const trpc = useTrpc()
// const {data:users} = useQuery(trpc.getUSers.queryOptions())
//   return (
//     <div>{json.stringify(users)}</div>
//   )
// }

// export default ClientComponent
