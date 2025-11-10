import prisma from '@/lib/prisma'
import { caller } from '@/trpc/server'
import Image from 'next/image'

export default async function Home() {
  // const users = await caller.getUsers()
  const user = await prisma.user.findMany()
  console.log(JSON.stringify({ user }))
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black"></div>
  )
}
