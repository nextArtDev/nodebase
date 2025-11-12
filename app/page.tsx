import TestAi from '@/components/TestAi'
import { caller } from '@/trpc/server'

export default async function Home() {
  const users = await caller.getUsers()
  console.log(JSON.stringify({ users }))
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TestAi />
    </div>
  )
}
