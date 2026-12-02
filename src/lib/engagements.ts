/**
 * Operating engagements: one source for /case-studies, /case-studies/$slug and
 * the "Brands served" tags on /cores.
 *
 * Every figure here comes from a platform export, a live-site measurement or our
 * delivery log. Where a result is not yet measured, say so; never fill the gap.
 * Voice: a firm, not a vendor. No prices or currencies.
 */
import type { Core } from './cores'

export type CoreId = Core['id']

export type Lane = {
  name: string
  /** [start column (0-based), column span, label] */
  items: Array<[number, number, string]>
}

export type Engagement = {
  slug: string
  client: string
  sector: string
  period: string
  headline: string
  summary: string
  status?: string
  cores: Array<{ id: CoreId; did: string }>
  stats: Array<{ value: string; label: string }>
  situation: string
  complication: string
  resolution: string
  work: Array<{ title: string; points: string[] }>
  bars?: { title: string; rows: Array<{ label: string; value: string; pct: number }> }
  table?: { title: string; head: [string, string, string]; rows: Array<[string, string, string]> }
  flow?: { title: string; steps: Array<{ title: string; body: string }> }
  swimlane: { title: string; columns: string[]; lanes: Lane[] }
  images?: Array<{ src: string; alt: string; width: number; height: number }>
  next: Array<{ title: string; body: string }>
  note: string
}

export const ENGAGEMENTS: Engagement[] = [
  {
    slug: 'palm-regal',
    client: 'Palm Regal Resort',
    sector: 'Hospitality · Gopalpur on Sea',
    period: '30 October to 3 December 2026',
    headline: 'A coastal resort with its own digital front desk.',
    summary:
      'A guest experience, a direct booking path, a multilingual AI concierge and a central content system, built as one platform.',
    cores: [
      { id: 'product', did: 'Guest platform, booking hand-off and operator console' },
      { id: 'ai', did: 'Multilingual AI concierge with human hand-off and spend controls' },
      { id: 'visibility', did: 'Lodging structured data and search-ready content' },
      { id: 'creative', did: 'Design system and cinematic brand experience' },
    ],
    stats: [
      { value: '~87%', label: 'faster phone load, about 15 seconds to about 2' },
      { value: '24/7', label: 'AI concierge availability, with hand-off to the team' },
      { value: '3', label: 'suite journeys and twelve facilities presented' },
      { value: '7', label: 'stops on a scroll-driven coast map' },
    ],
    situation: 'A family resort and homestay with three suite types, twelve facilities and a coastline worth the trip.',
    complication: 'It needed an owned experience able to sell the stay, answer guests at any hour and carry them into a booking.',
    resolution: 'One platform in four layers: experience, commerce, intelligence and control.',
    work: [
      { title: 'Experience', points: ['A day-to-night journey through the property', 'Suite carousels, facility chapters and gallery', 'Interactive coast map drawn from real geography'] },
      { title: 'Commerce', points: ['Stay picker into the booking engine, dates and guests filled in', 'Enquiry that continues on WhatsApp', 'Restaurant menu page'] },
      { title: 'Intelligence', points: ['AI concierge that replies in the guest’s own language', 'Searched dates, group size and topics surfaced', 'Knowledge gaps with one-click answers'] },
      { title: 'Control', points: ['Private operator console for guest conversations', 'Central content system for text and photos', 'Testimonials, site status and usage safeguards'] },
    ],
    flow: {
      title: 'The concierge learns from every question.',
      steps: [
        { title: 'Guest asks', body: 'Any hour, in their own language.' },
        { title: 'Concierge reads', body: 'The website and uploaded documents.' },
        { title: 'Answers', body: 'Without inventing prices or promises.' },
        { title: 'Hands off', body: 'To a person when unsure.' },
        { title: 'Team teaches', body: 'Gaps become new answers.' },
      ],
    },
    swimlane: {
      title: 'Five weeks, parallel workstreams.',
      columns: ['30 Oct to 4 Nov', '7 to 14 Nov', '15 to 17 Nov', '24 Nov to 3 Dec'],
      lanes: [
        { name: 'Experience', items: [[0, 1, 'First site, design system, coast map'], [1, 1, 'New hero and motion refinement'], [2, 1, 'Loading and scroll polish'], [3, 1, 'Phone review and fixes']] },
        { name: 'Commerce', items: [[1, 1, 'Booking engine hand-off'], [2, 1, 'WhatsApp hand-off'], [3, 1, 'Restaurant menu']] },
        { name: 'AI', items: [[1, 1, 'Concierge launched'], [2, 1, 'Conversation redesign']] },
        { name: 'Control', items: [[1, 2, 'Console, content editor and insights'], [3, 1, 'Analytics live']] },
      ],
    },
    images: [
      { src: '/images/case-studies/palm-desktop.jpg', alt: 'Palm Regal Resort website, opening screen', width: 1440, height: 900 },
      { src: '/images/case-studies/palm-suites.jpg', alt: 'Palm Regal Resort website, suites section', width: 1440, height: 900 },
    ],
    next: [
      { title: 'Baseline demand', body: 'Record enquiries, direct bookings and search impressions.' },
      { title: 'Complete the assets', body: 'Remaining suite and facility photography.' },
      { title: 'Grow', body: 'Visibility and growth work on a measured base.' },
    ],
    note: 'Load times were measured in a phone review. Booking, ranking and impression results are not yet reported.',
  },
  {
    slug: 'heapvue',
    client: 'Heapvue',
    sector: 'B2B software',
    period: '4 October to 3 November 2026',
    headline: 'From a standing start to a working demand engine.',
    summary: 'In one month: first leads, a site that search engines and assistants can read, and a disciplined creative-testing loop.',
    cores: [
      { id: 'growth', did: 'Eight paid creatives tested, kept or paused on evidence' },
      { id: 'visibility', did: 'Structured data, sitemap and share previews on 23 of 23 pages' },
      { id: 'intelligence', did: '133 items identified across four reviews' },
      { id: 'creative', did: 'Brand kit, business profile and social content' },
    ],
    stats: [
      { value: '6', label: 'leads in the first month of paid social' },
      { value: '82%', label: 'lower cost per lead on the winning creative than the blended figure' },
      { value: '92%', label: 'faster desktop load, 8.8 seconds to 0.7' },
      { value: '59%', label: 'lighter home page' },
    ],
    situation: 'A software company with products ready to sell and no paid demand running.',
    complication: 'Search engines and AI assistants could not read the site well, and pages took up to 8.8 seconds to load.',
    resolution: 'One programme: diagnose, repair the digital core, then test demand and keep only what earns leads.',
    work: [
      { title: 'Diagnose', points: ['52-item structural review', '48 AI answers and 9 online profiles assessed'] },
      { title: 'Position', points: ['Positioning and sales-led commercial decisions', 'A 24 business hour response commitment'] },
      { title: 'Repair', points: ['Sitemap, robots and structured data', 'One declared address and share preview per page'] },
      { title: 'Activate', points: ['Eight ad creatives with lead tracking', 'Instagram and LinkedIn content'] },
    ],
    bars: {
      title: 'Acquisition funnel, first month',
      rows: [
        { label: 'Impressions', value: '7,410', pct: 100 },
        { label: 'Reach', value: '6,055', pct: 82 },
        { label: 'Link clicks', value: '156', pct: 22 },
        { label: 'Landing page views', value: '100', pct: 15 },
        { label: 'Leads', value: '6', pct: 5 },
      ],
    },
    table: {
      title: 'From hard to read, to machine-ready.',
      head: ['Discovery layer', 'Before', 'After'],
      rows: [
        ['Crawl access', 'Incomplete', 'Sitemap and robots added'],
        ['Structured data', 'Missing', 'Organisation and FAQ'],
        ['Share previews', 'Incomplete', '23 of 23 pages'],
        ['Service tile errors', '5', '0'],
        ['Desktop load', 'Up to 8.8 s', '0.4 to 0.7 s'],
      ],
    },
    swimlane: {
      title: 'One month, four Cores in parallel.',
      columns: ['4 to 9 Oct', '14 to 17 Oct', '19 Oct', '21 to 26 Oct'],
      lanes: [
        { name: 'Intelligence', items: [[0, 1, 'Discovery and structural review'], [1, 1, 'Site, AI answer and profile audits'], [3, 1, 'Second audit']] },
        { name: 'Visibility', items: [[1, 1, 'Fix plans issued'], [3, 1, 'Retest of fixes']] },
        { name: 'Growth', items: [[0, 4, 'Paid social from 5 October: tested, paused and kept on results']] },
        { name: 'Creative', items: [[1, 1, 'Brand kit'], [2, 1, 'Carousel and announcement'], [3, 1, 'Content cadence']] },
      ],
    },
    next: [
      { title: 'Verify the remaining fixes', body: 'Close the short list from the second review.' },
      { title: 'Scale the winner', body: 'Extend the winning angle and widen the sample.' },
      { title: 'Build authority', body: 'Third-party presence that answer engines can cite.' },
    ],
    note: 'Six leads is a small sample, so read cost per lead as an early signal. Speed figures are lab tests.',
  },
  {
    slug: 'faydo',
    client: 'Faydo',
    sector: 'Consumer fintech',
    period: '21 September to 22 October 2026',
    headline: 'Reaching beyond the people already following.',
    summary: 'A one-month reach programme across owned content, a micro-creator and tightly bounded paid distribution.',
    cores: [
      { id: 'growth', did: 'Reach programme across owned, creator and paid levers' },
      { id: 'intelligence', did: 'Competitor and funnel analysis' },
      { id: 'creative', did: 'Reels, posts and a micro-creator activation' },
    ],
    stats: [
      { value: '11,257', label: 'Instagram views, organic and paid combined' },
      { value: '~98%', label: 'of views from people not yet following' },
      { value: '444', label: 'content interactions' },
      { value: '42', label: 'paid link clicks' },
    ],
    situation: 'A consumer fintech offering discounted gift cards, with a small social base and an app to fill.',
    complication: 'Growth was capped at the existing audience, with no structured route to new people.',
    resolution: 'Three levers read together, then a capture and conversion design for what comes next.',
    work: [
      { title: 'Content', points: ['Posts, reels and account management', '68.7% of interactions from non-followers'] },
      { title: 'Creator', points: ['A micro-creator Reel', 'About 4,000 organic views, counted separately'] },
      { title: 'Paid', points: ['Tightly bounded distribution', '10,418 ad views across 8,921 accounts'] },
      { title: 'Insight', points: ['Category and funnel analysis', 'Product readiness named as the next unlock'] },
    ],
    bars: {
      title: 'Where views came from',
      rows: [
        { label: 'Posts', value: '54.7%', pct: 55 },
        { label: 'Reels', value: '42.9%', pct: 43 },
        { label: 'Stories', value: '2.4%', pct: 3 },
      ],
    },
    flow: {
      title: 'The recommended path from reach to repeat purchase.',
      steps: [
        { title: 'Reach', body: 'Price-check reels and a savings calendar.' },
        { title: 'Capture', body: 'A lead asset and an owned deal channel.' },
        { title: 'Convert', body: 'A weekly deal rhythm and a plain trust page.' },
        { title: 'Repeat', body: 'Reminders and a referral loop.' },
      ],
    },
    swimlane: {
      title: 'A proposed weekly operating rhythm.',
      columns: ['Monday', 'Wednesday', 'Friday', 'Weekend'],
      lanes: [
        { name: 'Reach', items: [[0, 1, 'Price check Reel'], [3, 1, 'Brand of the day']] },
        { name: 'Capture', items: [[1, 1, 'Savings carousel'], [3, 1, 'Next week teaser']] },
        { name: 'Convert', items: [[2, 1, 'Weekly deal drop']] },
      ],
    },
    next: [
      { title: 'Fix the landing', body: 'Product and offer readiness before more traffic.' },
      { title: 'Capture', body: 'An owned channel so viewers can be reached again.' },
      { title: 'Convert and repeat', body: 'Measured to first and second purchase.' },
    ],
    note: 'Paid ad views are included in total views. The funnel and weekly rhythm are recommendations, not measured results.',
  },
  {
    slug: 'shrey-ivf',
    client: 'Shrey IVF',
    sector: 'Fertility care · Ahmedabad',
    period: '6 November to 1 December 2026',
    headline: 'A hospital reputation, rebuilt as an IVF brand.',
    summary: 'Positioning, brand, patient journey and a careful digital core for a fertility centre inside a maternity hospital.',
    status: 'Build complete, ahead of launch',
    cores: [
      { id: 'creative', did: 'A new brand lock-up and design system' },
      { id: 'product', did: 'Patient journey experience, built and under version control' },
      { id: 'visibility', did: 'Medical clinic and FAQ structured data' },
      { id: 'intelligence', did: 'Category research that set the positioning' },
    ],
    stats: [
      { value: '19 to 1', label: 'planned pages brought into one patient journey, plus essentials' },
      { value: '13', label: 'treatments organised into five groups' },
      { value: '4', label: 'starting pathways for patients' },
      { value: '6', label: 'stages from fertility care to after birth' },
    ],
    situation: 'A fertility centre with its own IVF lab, inside a hospital with its own gynaecology and obstetrics unit.',
    complication: 'National chains compete on scale, and the centre needed an identity patients could trust on its own terms.',
    resolution: 'Lead with proximity, honesty and continuity: care from IVF through to safe delivery under one roof.',
    work: [
      { title: 'Research', points: ['Category and competitor review', 'Patient concerns on cost and clarity mapped'] },
      { title: 'Brand', points: ['“Shrey IVF” lock-up keeping the original emblem', 'Voice and design brief'] },
      { title: 'Journey', points: ['Guided pathways and an IVF-to-delivery story', 'Patient questions answered plainly'] },
      { title: 'Trust', points: ['Claims held to what can be verified', 'Privacy, terms and medical disclaimer'] },
    ],
    flow: {
      title: 'The patient journey, from first worry to after birth.',
      steps: [
        { title: 'Start where you are', body: 'Four pathways into the right information.' },
        { title: 'Consult and assess', body: 'Both partners, with a clear first visit.' },
        { title: 'Plan and support', body: 'Root cause, plan and continuous care.' },
        { title: 'Through delivery', body: 'One hospital, one team, one record.' },
      ],
    },
    swimlane: {
      title: 'From first research to a tested build.',
      columns: ['6 Nov', '7 to 12 Nov', '28 Nov', '1 Dec'],
      lanes: [
        { name: 'Intelligence', items: [[0, 1, 'Brand and category research'], [2, 1, 'Client review']] },
        { name: 'Creative', items: [[0, 1, 'Design directions'], [2, 1, 'New logo lock-up']] },
        { name: 'Product', items: [[0, 1, 'First build'], [1, 1, 'Components and map'], [2, 1, 'IVF focus and refinement'], [3, 1, 'Build checks and delivery']] },
        { name: 'Visibility', items: [[0, 1, 'Metadata and structured data'], [2, 1, 'Clinic schema update']] },
      ],
    },
    next: [
      { title: 'Verified details', body: 'Doctor profiles, registration and confirmed hours.' },
      { title: 'Real photography', body: 'A shoot and consented patient voices.' },
      { title: 'Launch and measure', body: 'Production domain, booking route and a baseline.' },
    ],
    note: 'The site is not yet live, so no traffic or patient outcomes are claimed.',
  },
]

export const engagementsFor = (id: CoreId) => ENGAGEMENTS.filter((e) => e.cores.some((c) => c.id === id))
