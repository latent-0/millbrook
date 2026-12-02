/**
 * The Rothenhall Cores: the seven practices the firm is organised around.
 * Every page that names a Core reads it from here, so the wording stays the same
 * across the home page, /cores and the contact form.
 *
 * Voice: a firm, not a vendor. We take ownership, build and operate. Never
 * "services", "packages", "plans" or prices.
 */
export type Core = {
  id: 'revenue' | 'growth' | 'visibility' | 'ai' | 'product' | 'intelligence' | 'creative'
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
    id: 'revenue',
    n: '01',
    name: 'Revenue Core',
    scope: 'B2B prospecting · Outbound · Pipeline generation',
    headline: 'Pipeline, built with intent.',
    body: 'We design and operate the outbound engine: which accounts to pursue, how to reach the people who decide, and what to say when they answer. Every conversation traces back to the accounts that matter.',
    capabilities: [
      'Account selection and ideal customer definition',
      'Prospect research and list building',
      'Outbound across email and LinkedIn',
      'Qualification and meeting generation',
      'Pipeline reporting tied to revenue',
    ],
  },
  {
    id: 'growth',
    n: '02',
    name: 'Growth Core',
    scope: 'Go-to-market · Marketing · Customer acquisition',
    headline: 'Go-to-market, owned end to end.',
    body: 'Positioning, channels and acquisition, set against the markets you actually sell in. We hold the plan and the numbers, and adjust both as the evidence comes in.',
    capabilities: [
      'Positioning, ideal customer profile and messaging',
      'Go-to-market strategy and launches',
      'Paid and organic acquisition',
      'Funnel and conversion',
      'Lifecycle, CRM and email',
    ],
  },
  {
    id: 'visibility',
    n: '03',
    name: 'Visibility Core',
    scope: 'SEO · GEO · AI search visibility',
    headline: 'Named by search engines and AI alike.',
    body: 'Buyers now ask an AI who to hire before they ask anyone else. We make sure search results and answer engines name you, describe you correctly and cite you, measured as rates over repeated runs.',
    capabilities: [
      'Technical and on-page SEO',
      'Generative and answer engine optimisation (GEO and AEO)',
      'Entity and structured data work',
      'Third-party citations and category presence',
      'Citation rates measured on Cailyx',
    ],
  },
  {
    id: 'ai',
    n: '04',
    name: 'AI Core',
    scope: 'AI agents · Automation · Integrations',
    headline: 'AI built around the team using it.',
    body: 'We design, build and integrate AI agents and automations around how a specific team already works, so the work itself changes and the tools are used.',
    capabilities: [
      'Workflow assessment, one team at a time',
      'Custom AI agents',
      'Process automation',
      'Integrations across CRM, data and internal tools',
      'Evaluation, adoption and handover',
    ],
  },
  {
    id: 'product',
    n: '05',
    name: 'Product Core',
    scope: 'Product management · Engineering',
    headline: 'Products, from first line to scale.',
    body: 'We build new products from zero, or take ownership of an existing product and carry it forward. Product management and engineering sit in one team, accountable for what ships.',
    capabilities: [
      'Product strategy and roadmap',
      'New products built from scratch',
      'Takeover of existing products and codebases',
      'Design and engineering',
      'Release, measurement and iteration',
    ],
  },
  {
    id: 'intelligence',
    n: '06',
    name: 'Intelligence Core',
    scope: 'Market research · Competitive intelligence',
    headline: 'Decisions made on evidence.',
    body: 'Before a market is entered or a position taken, we establish the facts: who buys, who competes, and where the opening is. Every finding is sourced, dated and built to be acted on.',
    capabilities: [
      'Market sizing and segmentation',
      'Buyer and customer research',
      'Competitor profiling and monitoring',
      'Category and positioning analysis',
      'Board and investor briefs',
    ],
  },
  {
    id: 'creative',
    n: '07',
    name: 'Creative Core',
    scope: 'Branding · Content · Design',
    headline: 'A brand worth being named.',
    body: 'Identity, voice and the content that carries them. We build brands with the restraint and consistency that make a company recognisable before its name is read.',
    capabilities: [
      'Brand strategy and identity',
      'Visual and verbal systems',
      'Editorial and thought leadership',
      'Design for web, product and campaigns',
      'Motion and social',
    ],
  },
]
