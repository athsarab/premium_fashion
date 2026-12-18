import type { Metadata } from 'next'
import { AccountPage } from '@/components/fashion/account-page'

export const metadata: Metadata = {
  title: 'Your Account',
  description: 'Create and manage your JEILEE’S account.',
  robots: { index: false, follow: false },
}

export default function Account() {
  return <AccountPage />
}