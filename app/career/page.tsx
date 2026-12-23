import { localizedMetadata } from '@/lib/site-metadata'
import ContactsContent from '@/components/contacts/contacts-content'
import { PageLayout } from '@/components/page-layout'

export const metadata = localizedMetadata('/career', 'ru')

export default function CareerPage() {
  return (
    <PageLayout>
      <ContactsContent />
    </PageLayout>
  )
}
