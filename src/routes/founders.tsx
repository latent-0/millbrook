import { createFileRoute, redirect } from '@tanstack/react-router'

// /founders used to be the invite-only diagnostic claim page (now /claim-diagnostic).
// It now permanently forwards to the About page.
export const Route = createFileRoute('/founders')({
  beforeLoad: () => {
    throw redirect({ to: '/about', statusCode: 301 })
  },
})
