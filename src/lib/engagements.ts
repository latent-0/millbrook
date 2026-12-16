/**
 * Operating engagements: one source for /case-studies, /case-studies/$slug and
 * the "Brands served" tags on /cores.
 *
 * Every figure here comes from a platform export, a live-site measurement or our
 * delivery log. Rates in `metrics` are computed only from those figures. Where a
 * result is not yet measured, say so; never fill the gap.
 * Voice: a firm, not a vendor. No prices or currencies.
 *
 * The /case-studies listing reads only slug, client, sector, headline, stats[0]
 * and cores. Everything else is detail-page copy, written in funnel and
 * performance terms.
 */
import type { Core } from './cores'

export type CoreId = Core['id']

export type Lane = {
  name: string
  /** [start column (0-based), column span, label] */
  items: Array<[number, number, string]>
}

export type Metric = { term: string; value: string; note: string }

export type Engagement = {
  slug: string
  client: string
  sector: string
  /** What the work was, in searchers' words. Used in the page title, which
      Google also uses for Dynamic Search Ads and AI Max headlines. */
  focus: string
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
  metrics?: { title: string; rows: Metric[] }
  bars?: { title: string; rows: Array<{ label: string; value: string; pct: number }> }
  table?: { title: string; head: [string, string, string]; rows: Array<[string, string, string]> }
  flow?: { title: string; steps: Array<{ title: string; body: string }> }
  swimlane?: { title: string; columns: string[]; lanes: Lane[] }
  quote?: { text: string; name: string; role: string }
  /** Published diagnostic brief, if there is one. */
  report?: string
  images?: Array<{ src: string; alt: string; width: number; height: number }>
  next: Array<{ title: string; body: string }>
  note: string
}

export const ENGAGEMENTS: Engagement[] = [
  {
    slug: 'palm-regal',
    focus: 'AI Concierge and Direct Booking',
    client: 'Palm Regal Resort',
    sector: 'Hospitality · Gopalpur on Sea',
    period: '30 October to 3 December 2026',
    headline: 'A coastal resort with its own digital front desk.',
    summary:
      'A full-funnel direct booking platform: an owned brand experience at the top, an AI lead concierge for capture and qualification, and three conversion paths at the bottom.',
    cores: [
      { id: 'ai', did: 'AI lead concierge, direct booking funnel and operator console: capture, qualification and conversion in one platform' },
      { id: 'visibility', did: 'Lodging schema and search-ready content for organic discovery' },
      { id: 'creative', did: 'Design system and brand experience for the top of the funnel' },
    ],
    stats: [
      { value: '24/7', label: 'AI lead concierge, turning guest questions into booking enquiries' },
      { value: '3', label: 'conversion paths: the booking engine, WhatsApp and the team' },
      { value: '3', label: 'intent signals captured per lead: dates, group size and topic' },
      { value: '7', label: 'stops on a scroll-driven coast map' },
    ],
    situation:
      'A family resort and homestay with three suite types and twelve facilities, and no owned funnel to turn interest into direct bookings.',
    complication:
      'Guest questions arrived at all hours with no lead capture, no intent data and no attribution, so demand could be neither qualified nor measured.',
    resolution:
      'One full-funnel platform: experience for awareness, a concierge for capture and qualification, three conversion paths, and a console that closes the loop.',
    work: [
      { title: 'Awareness (TOFU)', points: ['A day-to-night brand journey through the property', 'Suite carousels, facility chapters and gallery', 'Interactive coast map drawn from real geography'] },
      { title: 'Consideration (MOFU)', points: ['AI concierge that answers in the guest’s own language', 'Intent captured: dates, group size and topic', 'Leads qualified before any hand-off'] },
      { title: 'Conversion (BOFU)', points: ['Stay picker into the booking engine, dates and guests prefilled', 'Enquiry that continues on WhatsApp', 'Hand-off to the team for high-intent guests'] },
      { title: 'Measurement', points: ['Private console for every guest conversation', 'Knowledge gaps turned into new answers', 'Analytics live, the base for funnel reporting'] },
    ],
    metrics: {
      title: 'The funnel is instrumented. The baseline comes next.',
      rows: [
        { term: 'Lead capture coverage', value: '24/7', note: 'Every guest question can become a lead, at any hour, in the guest’s language.' },
        { term: 'Conversion paths', value: '3', note: 'Booking engine, WhatsApp and the team, so high-intent guests have a next step.' },
        { term: 'Intent signals per lead', value: '3', note: 'Dates, group size and topic, the inputs for lead qualification.' },
        { term: 'Enquiry CVR', value: 'Baseline next', note: 'Analytics went live in the final week, so no conversion rate is claimed yet.' },
        { term: 'Direct booking share', value: 'Not yet reported', note: 'Read once enquiries and bookings are attributed by source.' },
        { term: 'Cost per enquiry', value: 'Not yet reported', note: 'Read once acquisition spend runs against the funnel.' },
      ],
    },
    flow: {
      title: 'Every guest question becomes a qualified lead.',
      steps: [
        { title: 'Guest asks', body: 'Top of funnel. Any hour, in their own language.' },
        { title: 'Concierge answers', body: 'From the website and documents, without inventing prices or promises.' },
        { title: 'Qualifies', body: 'Dates, group size and intent captured.' },
        { title: 'Converts', body: 'Into the booking engine, WhatsApp or the team.' },
        { title: 'Learns', body: 'Gaps become new answers for the next guest.' },
      ],
    },
    swimlane: {
      title: 'Five weeks, parallel workstreams.',
      columns: ['30 Oct to 4 Nov', '7 to 14 Nov', '15 to 17 Nov', '24 Nov to 3 Dec'],
      lanes: [
        { name: 'Experience', items: [[0, 1, 'First site, design system, coast map'], [1, 1, 'New hero and motion refinement'], [2, 1, 'Loading and scroll polish'], [3, 1, 'Phone review and fixes']] },
        { name: 'Conversion', items: [[1, 1, 'Booking engine hand-off'], [2, 1, 'WhatsApp hand-off'], [3, 1, 'Restaurant menu']] },
        { name: 'Lead capture', items: [[1, 1, 'Concierge launched'], [2, 1, 'Conversation redesign']] },
        { name: 'Measurement', items: [[1, 2, 'Console, content editor and insights'], [3, 1, 'Analytics live']] },
      ],
    },
    images: [
      { src: '/images/case-studies/palm-desktop.jpg', alt: 'Palm Regal Resort website, opening screen', width: 1440, height: 900 },
      { src: '/images/case-studies/palm-suites.jpg', alt: 'Palm Regal Resort website, suites section', width: 1440, height: 900 },
    ],
    next: [
      { title: 'Set the baseline', body: 'Enquiry volume, concierge-to-enquiry rate, direct booking share and search impressions.' },
      { title: 'Complete the assets', body: 'Remaining suite and facility photography for the consideration stage.' },
      { title: 'Scale acquisition', body: 'Paid and organic demand on a measured funnel, read by cost per enquiry.' },
    ],
    note: 'Enquiry, conversion, booking, ranking and impression results are not yet reported.',
  },
  {
    slug: 'heapvue',
    focus: 'B2B Paid Acquisition and Technical SEO',
    client: 'Heapvue',
    sector: 'B2B software',
    period: '4 October to 3 November 2026',
    headline: 'From a standing start to a working demand engine.',
    summary:
      'In one month: a paid funnel from impression to lead, a creative-testing loop read on cost per lead, and a site that search engines and answer engines can read.',
    cores: [
      { id: 'growth', did: 'Paid acquisition: eight creatives tested, kept or paused on CTR and cost per lead' },
      { id: 'visibility', did: 'Technical SEO and GEO: schema, sitemap and share previews on 23 of 23 pages' },
      { id: 'ai', did: 'Marketing intelligence: 133 items found across four audits, from crawl access to AI answers' },
      { id: 'creative', did: 'Brand kit, business profile and creative for paid and organic' },
    ],
    stats: [
      { value: '6', label: 'leads in the first month' },
      { value: '82%', label: 'lower CPL on the winning creative than the blended CPL' },
      { value: '6%', label: 'landing page conversion rate, 100 views to 6 leads' },
      { value: '92%', label: 'faster desktop load, 8.8 seconds to 0.7' },
    ],
    situation: 'A B2B software company with products ready to sell, no paid acquisition running and no funnel to measure.',
    complication:
      'There was no top of funnel. Search and answer engines could not read the site well, and pages took up to 8.8 seconds to load, a tax on every paid click.',
    resolution:
      'Diagnose, repair the conversion surface, then run paid demand tests and keep only the creatives that earn leads at a lower CPL.',
    work: [
      { title: 'Diagnose', points: ['52-item technical review', '48 AI answers and 9 online profiles assessed for accuracy and citation'] },
      { title: 'Position', points: ['Positioning and sales-led go-to-market decisions', 'A 24 business hour speed-to-lead commitment'] },
      { title: 'Repair', points: ['Sitemap, robots and structured data for crawl and AI citation', 'A canonical address and share preview on every page'] },
      { title: 'Activate', points: ['Eight creatives with lead tracking, read on CTR and CPL', 'Organic content on Instagram and LinkedIn'] },
    ],
    metrics: {
      title: 'Every stage of the funnel, read in month one.',
      rows: [
        { term: 'Link CTR', value: '2.1%', note: '156 link clicks from 7,410 impressions.' },
        { term: 'Frequency', value: '1.22', note: '7,410 impressions across 6,055 people reached.' },
        { term: 'Click to landing page view', value: '64%', note: '100 of 156 clicks reached a loaded landing page.' },
        { term: 'Landing page CVR', value: '6%', note: '6 leads from 100 landing page views.' },
        { term: 'CPL, winning creative', value: '82% lower', note: 'Against the blended cost per lead across all eight creatives.' },
        { term: 'MQL, SQL and CAC', value: 'Not yet reported', note: 'Lead qualification is the next measure, so CAC can be read, not guessed.' },
      ],
    },
    bars: {
      title: 'Paid funnel, first month: impression to lead',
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
        ['Home page weight', 'Baseline', '59% lighter'],
      ],
    },
    swimlane: {
      title: 'One month, four workstreams in parallel.',
      columns: ['4 to 9 Oct', '14 to 17 Oct', '19 Oct', '21 to 26 Oct'],
      lanes: [
        { name: 'Audits', items: [[0, 1, 'Discovery and technical review'], [1, 1, 'Site, AI answer and profile audits'], [3, 1, 'Second audit']] },
        { name: 'Visibility', items: [[1, 1, 'Fix plans issued'], [3, 1, 'Retest of fixes']] },
        { name: 'Growth', items: [[0, 4, 'Paid demand testing from 5 October: creatives kept or paused on CTR and CPL']] },
        { name: 'Creative', items: [[1, 1, 'Brand kit'], [2, 1, 'Carousel and announcement'], [3, 1, 'Content cadence']] },
      ],
    },
    next: [
      { title: 'Scale the winner', body: 'Shift spend to the winning angle and widen the sample until CPL holds.' },
      { title: 'Qualify the pipeline', body: 'Track leads to MQL and SQL, so CAC is measured against revenue.' },
      { title: 'Build authority', body: 'Third-party presence that answer engines can cite, tracked by citation rate.' },
    ],
    note: 'Six leads is a small sample, so read CPL and CVR as early signals. Lead quality and CAC are not yet reported. Speed figures are lab tests.',
  },
  {
    slug: 'faydo',
    focus: 'Instagram Growth and Paid Social',
    client: 'Faydo',
    sector: 'Consumer fintech',
    period: '21 September to 22 October 2026',
    headline: 'Reaching beyond the people already following.',
    summary:
      'A one-month top-of-funnel programme across organic content, a micro-creator and tightly bounded paid distribution, read on net new reach, engagement and click-through.',
    cores: [
      { id: 'growth', did: 'Top-of-funnel reach across organic, creator and paid levers' },
      { id: 'ai', did: 'Marketing intelligence: competitor and funnel analysis, down to the conversion gap' },
      { id: 'creative', did: 'Reels, posts and a micro-creator activation' },
    ],
    stats: [
      { value: '11,257', label: 'Instagram views, organic and paid combined' },
      { value: '~98%', label: 'of views from non-followers: net new audience' },
      { value: '3.9%', label: 'engagement rate, 444 interactions on 11,257 views' },
      { value: '42', label: 'paid link clicks' },
    ],
    situation: 'A consumer fintech selling discounted gift cards, with a small social base and an app to fill.',
    complication:
      'Reach was capped at existing followers, with no route into new audiences and no capture step between a view and an install.',
    resolution:
      'Run three top-of-funnel levers and read them together, then design the capture and conversion stages for what comes next.',
    work: [
      { title: 'Organic', points: ['Posts, reels and account management', '68.7% of interactions from non-followers'] },
      { title: 'Creator', points: ['A micro-creator Reel', 'About 4,000 organic views, counted separately'] },
      { title: 'Paid', points: ['Tightly bounded distribution', '10,418 ad views across 8,921 accounts'] },
      { title: 'Insight', points: ['Category and funnel analysis', 'Landing and offer readiness named as the conversion bottleneck'] },
    ],
    metrics: {
      title: 'A top of funnel that reached new people.',
      rows: [
        { term: 'Net new reach', value: '~98%', note: 'Share of 11,257 views from people not yet following.' },
        { term: 'Engagement rate', value: '3.9%', note: '444 interactions on 11,257 views.' },
        { term: 'Non-follower engagement', value: '68.7%', note: 'Share of interactions from outside the existing audience.' },
        { term: 'Paid frequency', value: '1.17', note: '10,418 ad views across 8,921 accounts.' },
        { term: 'Paid link CTR', value: '0.4%', note: '42 link clicks from 10,418 ad views.' },
        { term: 'Installs, CPL and CAC', value: 'Not measured', note: 'The capture and conversion stages are designed, not yet live.' },
      ],
    },
    bars: {
      title: 'View sources, top of funnel',
      rows: [
        { label: 'Posts', value: '54.7%', pct: 55 },
        { label: 'Reels', value: '42.9%', pct: 43 },
        { label: 'Stories', value: '2.4%', pct: 3 },
      ],
    },
    flow: {
      title: 'The recommended full funnel, from reach to repeat purchase.',
      steps: [
        { title: 'Reach · TOFU', body: 'Price-check reels and a savings calendar.' },
        { title: 'Capture · MOFU', body: 'A lead asset and an owned deal channel, so viewers can be retargeted.' },
        { title: 'Convert · BOFU', body: 'A weekly deal rhythm and a plain trust page.' },
        { title: 'Retain', body: 'Reminders and a referral loop for repeat purchase.' },
      ],
    },
    swimlane: {
      title: 'A proposed weekly operating rhythm.',
      columns: ['Monday', 'Wednesday', 'Friday', 'Weekend'],
      lanes: [
        { name: 'TOFU', items: [[0, 1, 'Price check Reel'], [3, 1, 'Brand of the day']] },
        { name: 'MOFU', items: [[1, 1, 'Savings carousel'], [3, 1, 'Next week teaser']] },
        { name: 'BOFU', items: [[2, 1, 'Weekly deal drop']] },
      ],
    },
    next: [
      { title: 'Fix the landing', body: 'Landing page and offer readiness before more paid traffic, so each click can convert.' },
      { title: 'Build capture', body: 'An owned channel and lead asset, so reach becomes an audience that can be reached again.' },
      { title: 'Convert and retain', body: 'Measured to first and second purchase, then CAC and repeat rate.' },
    ],
    note: 'Paid ad views are included in total views. No install, lead or CAC figures are claimed. The funnel and weekly rhythm are recommendations, not measured results.',
  },
  {
    slug: 'shrey-ivf',
    focus: 'Fertility Clinic Brand Identity',
    client: 'Shrey IVF',
    sector: 'Fertility care · Ahmedabad',
    period: '6 November to 1 December 2026',
    headline: 'A trusted hospital name, now building a fertility brand.',
    summary:
      'Shrey IVF sits inside a hospital families already trust. We are building its fertility brand on that reputation, starting with phase one: the position, the identity, the voice and the first brand experience.',
    status: 'Phase one complete: brand foundation, ahead of launch',
    cores: [
      { id: 'creative', did: 'The Shrey IVF identity, built on the hospital’s original emblem, and its design system' },
      { id: 'ai', did: 'Category and patient intelligence that set the brand position, and a patient journey website built for the consideration stage' },
      { id: 'visibility', did: 'Medical clinic schema, so search and answer engines describe the brand correctly' },
    ],
    stats: [
      { value: '1', label: 'new identity, carrying the hospital’s original emblem forward' },
      { value: '3', label: 'brand pillars: proximity, honesty and continuity of care' },
      { value: '13', label: 'treatments organised into five groups, in one brand voice' },
      { value: '6', label: 'stages of care, from fertility to after birth, told as one story' },
    ],
    situation:
      'A hospital with a strong local reputation in gynaecology and obstetrics, and a fertility centre with its own IVF lab inside it.',
    complication:
      'The hospital’s brand equity did not yet carry over to IVF. Patients compare fertility care with national chains over a long consideration cycle, and the centre had no brand of its own to stand on.',
    resolution:
      'Build the Shrey IVF brand in phases, starting from the trust the hospital has already earned. Phase one sets the foundation: one position, one identity, one voice, and a first experience that expresses them.',
    work: [
      { title: 'Position', points: ['Category and competitor review', 'Patient concerns on cost and clarity mapped', 'A position of proximity, honesty and continuity'] },
      { title: 'Identity', points: ['“Shrey IVF” lock-up keeping the original emblem', 'A design system for every patient touchpoint'] },
      { title: 'Voice', points: ['Voice and design brief', 'Claims held to what can be verified, for trust at the consideration stage'] },
      { title: 'Expression', points: ['A patient journey from IVF through to delivery', 'Four pathways and questions answered plainly'] },
    ],
    metrics: {
      title: 'How the brand will be measured from launch.',
      rows: [
        { term: 'Brand awareness', value: 'Baseline at launch', note: 'Branded search and direct visits, read from day one of the live brand.' },
        { term: 'Share of search', value: 'Baseline at launch', note: 'Shrey IVF against the fertility chains patients compare it with.' },
        { term: 'AI citation rate', value: 'Baseline at launch', note: 'How often answer engines name and describe the centre correctly. Clinic schema is already in place.' },
        { term: 'Consultation CVR', value: 'From launch', note: 'Journey visits to consultation requests, once the booking route is live.' },
      ],
    },
    flow: {
      title: 'A brand built in phases, on a reputation already earned.',
      steps: [
        { title: 'Position', body: 'Phase one. What Shrey IVF stands for, and for whom.' },
        { title: 'Identity and voice', body: 'Phase one. How the brand looks, sounds and promises.' },
        { title: 'First experience', body: 'Phase one. The brand, expressed as a patient journey.' },
        { title: 'Proof', body: 'Next. Verified doctors, real photography and consented patient voices, the trust signals patients weigh.' },
        { title: 'Presence', body: 'Next. Launch, then share of search and AI citation rate from a baseline.' },
      ],
    },
    swimlane: {
      title: 'Phase one, from research to a finished identity.',
      columns: ['6 Nov', '7 to 12 Nov', '28 Nov', '1 Dec'],
      lanes: [
        { name: 'Research', items: [[0, 1, 'Brand and category research'], [2, 1, 'Client review']] },
        { name: 'Creative', items: [[0, 1, 'Identity directions'], [2, 1, 'New Shrey IVF lock-up']] },
        { name: 'Experience', items: [[0, 1, 'First brand experience'], [1, 1, 'Components and map'], [2, 1, 'IVF focus and refinement'], [3, 1, 'Build checks and delivery']] },
        { name: 'Visibility', items: [[0, 1, 'Metadata and structured data'], [2, 1, 'Clinic schema update']] },
      ],
    },
    next: [
      { title: 'Proof', body: 'Verified doctor profiles, registration and confirmed hours.' },
      { title: 'The brand on camera', body: 'A photography shoot and consented patient voices.' },
      { title: 'Launch and measure', body: 'Production launch, a consultation booking route and a brand awareness baseline.' },
    ],
    note: 'Phase one is complete and the brand is not yet live, so no traffic, enquiries, conversion rates or patient outcomes are claimed.',
  },
  {
    slug: 'day1tech',
    focus: 'AI Search Visibility (GEO)',
    client: 'DayOne Technologies',
    sector: 'Custom AI software · United States and India',
    period: 'September 2026',
    headline: 'A capable firm that answer engines could barely read.',
    summary: 'A visibility diagnostic, then a first phase of fixes to how search engines and AI assistants identify the company.',
    cores: [{ id: 'visibility', did: 'Diagnostic, entity declaration, structured data and list placements' }],
    stats: [
      { value: '3', label: 'new leads after phase one, as reported by the client' },
      { value: '62', label: 'AI Visibility Score out of 100 in our audit' },
      { value: '~51', label: 'characters of content readable without JavaScript at audit' },
    ],
    situation: 'A technology operating partner building custom AI software, trading since 2016.',
    complication: 'Almost all content sat behind JavaScript, the structured data did not declare the organisation, and the name collided with other products.',
    resolution: 'Declare the entity, fix the structured data, earn list placements, and plan rendering as the next unlock.',
    work: [
      { title: 'Diagnose', points: ['AI crawler access checked and found open', 'Rendering, structured data and name collision identified'] },
      { title: 'Repair', points: ['Company declared as an entity', 'Structured data corrected'] },
      { title: 'Corroborate', points: ['Placements on third-party lists'] },
    ],
    quote: { text: 'This was a really great tool for us. After your recent fixes, we got 3 new leads.', name: 'Kim Vemula', role: 'DayOne Technologies' },
    report: '/reports/day1tech',
    next: [
      { title: 'Server rendering', body: 'Make the page readable before any script runs.' },
      { title: 'Re-measure', body: 'Score again against a recorded baseline.' },
    ],
    note: 'The lead count is reported by the client. The score is from our audit of public pages.',
  },
  {
    slug: 'napkin',
    focus: 'AI Search Visibility Diagnostic',
    client: 'Napkin',
    sector: 'Creative AI studio · Dublin',
    period: 'August 2026',
    headline: 'A strong studio, invisible to AI search.',
    summary: 'A visibility diagnostic that found why answer engines were not naming the studio, with a prioritised fix list.',
    cores: [{ id: 'visibility', did: 'AI visibility diagnostic and fix list' }],
    stats: [
      { value: '43', label: 'AI Visibility Score out of 100 at diagnostic' },
      { value: '3', label: 'fixable causes identified' },
    ],
    situation: 'A creative AI studio with strong work and a Dublin client base.',
    complication: 'A network rule turned away AI crawlers, the name collided with a US tool, and the studio was absent from the lists assistants cite.',
    resolution: 'Name each cause, show the evidence and order the fixes.',
    work: [
      { title: 'Access', points: ['Perplexity, Claude and ChatGPT crawlers found blocked at the network edge'] },
      { title: 'Identity', points: ['Name collision with another company mapped'] },
      { title: 'Presence', points: ['Gaps in third-party category lists identified'] },
    ],
    quote: { text: 'I think your tool could be good for ad agencies too. It shares some of the similarities of the research we\u2019re also interested in.', name: 'Laurence O\u2019Byrne', role: 'Founder, Napkin' },
    report: '/reports/napkin',
    next: [
      { title: 'Open the door', body: 'Allow AI crawlers through the network rule.' },
      { title: 'Disambiguate', body: 'Make the studio unmistakable as an entity.' },
      { title: 'Get listed', body: 'Earn places on the lists assistants cite.' },
    ],
    note: 'A diagnostic engagement. No change in visibility or leads is claimed.',
  },
]

export const engagementsFor = (id: CoreId) => ENGAGEMENTS.filter((e) => e.cores.some((c) => c.id === id))
