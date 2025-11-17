import React from 'react'

type Props = {
  params: Promise<{
    workflowId: string
  }>
}

const page = async ({ params }: Props) => {
  const { workflowId } = await params
  return <div>id: {workflowId}</div>
}

export default page
