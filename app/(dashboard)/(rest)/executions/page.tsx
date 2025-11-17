import { requireAuth } from '@/lib/auth-utils'

type Props = {
  // searchParams: Promise<SearchParams>
  searchParams: unknown
}

const Page = async ({ searchParams }: Props) => {
  await requireAuth()
  return <>Page</>
}

export default Page
