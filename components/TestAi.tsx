'use client'
import { Button } from '@/components/ui/button'
import { useTRPC } from '@/trpc/client'

import { useMutation } from '@tanstack/react-query'
import React from 'react'

type Props = {}

const TestAi = (props: Props) => {
  const trpc = useTRPC()
  const testai = useMutation(trpc.geminiAi.mutationOptions())
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Button disabled={testai.isPending} onClick={() => testai.mutate()}>
        Test AI
      </Button>
    </div>
  )
}

export default TestAi
