import React from 'react'

type Props = {
  params: Promise<{
    executionId: string
  }>
}

const page = async ({ params }: Props) => {
  const { executionId } = await params
  return <div>id: {executionId}</div>
}

export default page
