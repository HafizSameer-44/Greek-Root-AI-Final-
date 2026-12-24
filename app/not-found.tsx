import { Button, PageHead } from '@/components/site'

export default function NotFound() {
  return (
    <PageHead
      title="We could not find that page."
      deck="The address may have changed. The services index and the home page are good places to continue."
      actions={
        <>
          <Button href="/">Go to the home page</Button>
          <Button href="/services" variant="line">
            See the services
          </Button>
        </>
      }
    />
  )
}
