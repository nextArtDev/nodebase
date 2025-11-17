import React from 'react'

type Props = {
  params: Promise<{
    credentialId: string
  }>
}

const page = async ({ params }: Props) => {
  const { credentialId } = await params
  return <div>id: {credentialId}</div>
}

export default page
