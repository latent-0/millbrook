import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { prefersReducedMotion } from './lib/reducedMotion'

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    // Page swaps crossfade (styles.css, "Page transitions"). Only when the
    // path changes: search-param and hash updates stay instant, and reduced
    // motion skips the transition entirely.
    defaultViewTransition: {
      types: ({ pathChanged }) =>
        pathChanged && !prefersReducedMotion()
          ? ['page']
          : false,
    },
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
