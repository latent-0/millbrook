import { createFileRoute, redirect } from '@tanstack/react-router'

// /services was retired when the firm moved to the Rothenhall Cores and stopped
// publishing prices. Old links forward permanently to /cores.
export const Route = createFileRoute('/services')({
  beforeLoad: () => {
    throw redirect({ to: '/cores', statusCode: 301 })
  },
})
