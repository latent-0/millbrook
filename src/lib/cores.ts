/**
 * The Rothenhall Cores: the four practices the AI marketing firm is organised
 * around. Every page that names a Core reads it from here, so the wording stays
 * the same across the home page, /cores, the case studies and the contact form.
 *
 * Merged on 6 December 2026 from seven Cores:
 *   Growth     = Revenue (outbound, pipeline) + Growth (GTM, acquisition)
 *   Visibility = Visibility (SEO, GEO, AI search)
 *   Creative   = Creative (brand, content, design), now with campaign creative
 *   AI         = AI (agents, automation) + Product (conversion platforms)
 *                + Intelligence (market and competitor research)
 *
 * Voice: a marketing firm, not a vendor or an agency. Every Core is described
 * by what it does for demand. Never "services", "packages", "plans" or prices.
 */
export type Core = {
  id: 'growth' | 'visibility' | 'creative' | 'ai'
  n: string
  name: string
  /** What the Core covers, as a short label. */
  scope: string
  /** One-line headline, nine words at most. */
  headline: string
  body: string
  capabilities: string[]
}

export const CORES: Core[] = [
  {
    id: 'growth',
    n: '01',
    name: 'Growth Core',
    scope: 'Go-to-market · Paid media · Outbound · Pipeline',
    headline: 'Demand, from first touch to qualified pipeline.',
    body: 'Positioning, paid media and outbound, run as one acquisition engine. We choose the audiences and accounts, build the campaigns, and read every channel on cost per lead, conversion and pipeline, moving spend to what earns.',
    capabilities: [
      'Positioning, ICP and messaging',
      'Go-to-market strategy and launches',
      'Paid media across Meta, Google and LinkedIn',
      'Outbound and B2B prospecting across email and LinkedIn',
      'Funnel, lifecycle and CRM, reported to pipeline',
    ],
  },
  {
    id: 'visibility',
    n: '02',
    name: 'Visibility Core',
    scope: 'SEO · GEO · AI search visibility',
    headline: 'Named by search engines and AI alike.',
    body: 'Buyers now ask an AI who to hire before they ask anyone else. We make sure search results and answer engines name you, describe you correctly and cite you, measured as citation rates over repeated runs.',
    capabilities: [
      'Technical and on-page SEO',
      'Generative and answer engine optimisation (GEO and AEO)',
      'Entity and structured data work',
      'Third-party citations and category presence',
      'Citation rates measured on Cailyx',
    ],
  },
  {
    id: 'creative',
    n: '03',
    name: 'Creative Core',
    scope: 'Brand · Campaign creative · Content · Social',
    headline: 'Creative that builds the brand and earns the click.',
    body: 'Identity, voice and the campaigns that carry them into market. We build the brand, then produce the ads, content and social that put it in front of buyers, with every creative tested and kept on evidence.',
    capabilities: [
      'Brand strategy and identity',
      'Visual and verbal systems',
      'Ad creative, tested and iterated on results',
      'Content, editorial and thought leadership',
      'Social and motion, planned and run on Motion',
    ],
  },
  {
    id: 'ai',
    n: '04',
    name: 'AI Core',
    scope: 'AI marketing agents · Automation · Marketing intelligence',
    headline: 'AI that runs the marketing engine.',
    body: 'The AI layer under every campaign: agents that capture and qualify leads, automation that moves them through the funnel, conversion platforms that turn visits into enquiries, and intelligence that tracks the market and competitors as they move.',
    capabilities: [
      'AI lead concierges and sales agents',
      'Marketing automation and CRM integration',
      'Websites, landing pages and conversion platforms',
      'Market, buyer and competitor intelligence',
      'Attribution and performance reporting',
    ],
  },
]
