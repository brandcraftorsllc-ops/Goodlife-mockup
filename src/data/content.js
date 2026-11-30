// All copy for the landing page lives here so it can be edited in one place.
// Facts are taken from the existing Good Life Keys business information:
// cash offer within 24 hours, buy as-is, no commission or closing costs on the
// seller's side, close in as little as a week, East Bay service area.

const img = (id, w = 1600, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const images = {
  hero: '1572120360610-d971b9d7767c',
  morning: '1449844908441-8829872d2607',
  livingRoom: '1502672260266-1c1ef2d93688',
  cottage: '1480074568708-e7b720bb3f09',
  keys: '1560518883-ce09059eeffa',
  kitchen: '1556909114-f6e7ad7d3136',
  sunset: '1558036117-15d82a90b9b1',
  dusk: '1568605114967-8130f3a36994',
  porch: '1570129477492-45c003edd2be',
}

export { img }

export const contact = {
  phoneDisplay: '(510) 588-5397',
  phoneVanity: '(510) LUV-KEYS',
  phoneHref: 'tel:+15105885397',
  area: 'Oakland, Berkeley, Hayward and the wider East Bay',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
  ],
}

export const nav = [
  { label: 'How it works', href: '#process' },
  { label: 'Situations', href: '#situations' },
  { label: 'Buying', href: '#doors' },
  { label: 'Partners', href: '#partners' },
  { label: 'FAQ', href: '#faq' },
]

export const heroPromises = [
  'Cash offer within 24 hours',
  'You choose the closing date',
  'No obligation, ever',
]

export const facts = [
  { value: '24', unit: 'hrs', label: 'to a written, no-obligation cash offer' },
  { value: '7', unit: 'days', label: 'is all it can take to close, or set your own date' },
  { value: '$0', unit: '', label: 'in commission or closing costs on your side' },
  { value: 'As‑is', unit: '', label: 'no repairs, no cleaning, no staging' },
]

export const ledger = [
  {
    topic: 'Getting it ready',
    usual: 'Repairs, cleaning and staging, paid out of your pocket',
    ours: 'Leave it exactly as it is, clutter and all',
  },
  {
    topic: 'Showings',
    usual: 'Months of strangers walking through your home',
    ours: 'One walkthrough, on a day that suits you',
  },
  {
    topic: 'Fees',
    usual: 'Agent commission and closing costs off the top',
    ours: 'No commission. No closing costs on your side',
  },
  {
    topic: 'Middlemen',
    usual: 'Inspectors, appraisers and underwriters',
    ours: 'Just you and a local buyer',
  },
  {
    topic: 'Certainty',
    usual: "Deals that collapse when a buyer's loan falls through",
    ours: 'Cash. No lender to wait on',
  },
  {
    topic: 'Timeline',
    usual: 'Decided by the market',
    ours: 'Decided by you, as soon as a week',
  },
]

export const doors = [
  {
    id: 'sell',
    number: '01',
    kicker: 'Sell for cash',
    title: 'Sell as-is, on your timeline',
    body: 'A direct cash purchase for houses in any condition. No listing, no open houses. You pick the closing date and we take care of the rest.',
    cta: { label: 'Get my cash offer', href: '#offer', mode: 'sell' },
    image: images.cottage,
    alt: 'White cottage with a red door behind a picket fence',
  },
  {
    id: 'beyond',
    number: '02',
    kicker: 'Beyond a cash sale',
    title: "When a straight sale doesn't fit",
    body: "Owe more than the house is worth? Tenants who aren't going anywhere? Cash is only the start. We have other ways to buy that most sellers have never heard of.",
    cta: { label: 'Tell us your situation', href: '#situations' },
    image: images.keys,
    alt: 'House keys resting beside a small model house',
  },
  {
    id: 'buy',
    number: '03',
    kicker: 'Buy or rent-to-own',
    title: 'Find a place to call home',
    body: "Not here to sell? We help buyers into homes too, including rent-to-own paths for people who aren't ready for a traditional mortgage today.",
    cta: { label: 'Ask about buying', href: '#offer', mode: 'buy' },
    image: images.kitchen,
    alt: 'A couple cooking together in a bright kitchen',
  },
]

export const partners = ['Agents', 'Contractors', 'Investors']

export const situations = [
  {
    name: 'Behind on payments',
    note: 'Time matters here. An offer within 24 hours and a close in as little as a week can help you act before things get harder.',
  },
  {
    name: 'Facing foreclosure',
    note: 'We move quickly and close on your timeline, so you can make a decision while you still have choices.',
  },
  {
    name: 'Inherited a house',
    note: "No need to clear it out or fix it up. We buy inherited homes exactly as they're left.",
  },
  {
    name: 'Probate',
    note: 'Take the time the process needs. We buy as-is, and you set the closing date.',
  },
  {
    name: 'Divorce',
    note: 'A clean, quick sale with one fair number on the table. No showings, no drawn-out listing.',
  },
  {
    name: 'Tired landlord',
    note: "Difficult tenants or tenants who aren't leaving? That's exactly where our alternatives to a straight sale come in.",
  },
  {
    name: 'Major repairs needed',
    note: 'Leave the roof, the plumbing and the to-do list to us. We buy houses in any condition.',
  },
  {
    name: 'Relocating',
    note: 'Line your closing date up with your move, and sell without flying back for showings.',
  },
  {
    name: 'Downsizing',
    note: 'Skip the staging and open houses. Sell the home as it is and move on to what comes next.',
  },
  {
    name: 'Vacant house',
    note: "An empty house still costs you every month. Turn it into cash without fixing or furnishing a thing.",
  },
  {
    name: 'Medical or legal bills',
    note: 'When you need funds freed up, a fast sale with no commission keeps more of the proceeds with you.',
  },
  {
    name: 'Owe more than it’s worth',
    note: "Upside down on the mortgage? A straight sale isn't your only option. Ask us about the alternatives.",
  },
  {
    name: 'Retirement',
    note: 'Simplify the next chapter. One conversation, one fair offer, and a closing date that suits your plans.',
  },
  {
    name: 'Something else',
    note: "Life doesn't always go to plan, and none of it surprises us. Tell us what's going on and we'll talk it through.",
  },
]

export const steps = [
  {
    when: 'Today',
    title: 'Tell us about the house',
    body: "Fill in a short form or give us a call. Just the address, its condition, and what you're hoping for.",
  },
  {
    when: 'On your schedule',
    title: 'We walk through it together',
    body: 'We visit the property, listen to what you need, and work toward a price that feels right to you.',
  },
  {
    when: 'Within 24 hours',
    title: 'Your cash offer arrives',
    body: 'A written offer with no obligation attached. Say yes, choose your closing date, and hand over the keys.',
  },
]

export const pledges = [
  { title: 'No obligation, ever.', body: 'Our offer is yours to consider. Saying no costs you nothing.' },
  { title: 'No pressure, no sales script.', body: 'An honest conversation about your house and what you need.' },
  { title: 'A real, local person.', body: 'The person who picks up the phone is the person you deal with.' },
  { title: 'Your details stay private.', body: 'We never share your information with anyone.' },
]

export const faqs = [
  {
    q: 'Do I pay any fees or commissions?',
    a: "No. There's no agent commission, and no closing costs on your side of the sale.",
  },
  {
    q: 'What condition does my house need to be in?',
    a: "Any condition at all. Don't repair, clean or stage a thing. We buy houses as-is.",
  },
  {
    q: 'How fast can you close?',
    a: 'In as little as a week. If you need longer, you choose the closing date that works for you.',
  },
  {
    q: 'Is the offer really no-obligation?',
    a: "Yes. You'll have a written cash offer within 24 hours, and you're free to walk away. No pressure, no sales script.",
  },
  {
    q: 'Can you help me buy a home too?',
    a: 'We can. Alongside buying houses, we help people find a place to call home, including rent-to-own options. Choose "I\'m buying" in the form below.',
  },
  {
    q: 'Do you work with agents, contractors and investors?',
    a: "We do. If you work in East Bay real estate and have a property or a project in mind, give us a call and let's talk.",
  },
]
