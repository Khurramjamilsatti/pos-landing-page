// ─────────────────────────────────────────────
//  MODEL LAYER — pure data, no UI concerns
// ─────────────────────────────────────────────

/** Navigation links */
export const navLinks = [
  { label: 'Industries', route: '/industries' },
  { label: 'Features',   route: '/features'   },
  { label: 'Pricing',    route: '/pricing'    },
  { label: 'Contact',    route: '/contact'    },
]

/** Live ticker transactions */
export const tickerItems = [
  { icon: '🍕', name: 'Pizza Palace',   detail: 'Table 7',       amount: '$48.50'  },
  { icon: '👗', name: 'StyleHouse',     detail: 'Online Order',  amount: '$134.00' },
  { icon: '💇', name: 'The Cut Studio', detail: 'Appointment',   amount: '$65.00'  },
  { icon: '🏋️', name: 'IronCore Gym',   detail: 'Monthly Pass',  amount: '$59.99'  },
  { icon: '☕', name: 'Dawn Brew Co.',  detail: 'Walk-In',       amount: '$18.75'  },
  { icon: '📚', name: 'Chapter & Co.',  detail: 'In-Store',      amount: '$42.00'  },
  { icon: '🌮', name: 'El Fuego Tacos', detail: 'Drive-Thru',    amount: '$27.60'  },
  { icon: '🧴', name: 'Glow Spa',       detail: 'Package Sale',  amount: '$210.00' },
]

/** Hero stats */
export const stats = [
  { value: '50K+', label: 'Active Businesses'   },
  { value: '$2.4B', label: 'Processed Monthly'  },
  { value: '99.9%', label: 'Uptime SLA'         },
  { value: '4.9★',  label: 'Average Rating'     },
]

/** Industry cards */
export const industries = [
  { icon: '🍽️', title: 'Restaurants',       desc: 'Table management, KDS integration, split bills, and real-time kitchen tickets — all in one flow.' },
  { icon: '🛍️', title: 'Retail',            desc: 'Inventory sync, barcode scanning, loyalty rewards, and multi-location stock visibility.' },
  { icon: '💆',  title: 'Beauty & Wellness', desc: 'Appointment booking, staff commissions, package management, and client history.' },
  { icon: '🏋️', title: 'Fitness & Studios', desc: 'Membership billing, class scheduling, attendance tracking, and drop-in passes.' },
  { icon: '☕',  title: 'Cafés & Bars',      desc: 'Tab management, quick-fire ordering, tip prompts, and end-of-night reconciliation.' },
  { icon: '🎟️', title: 'Events & Venues',   desc: 'Ticket sales, wristband scanning, concession stations, and real-time revenue dashboards.' },
]

/** Feature cards */
export const features = [
  {
    gradient: 'linear-gradient(90deg, #7C3AED, #FF4F5E)',
    icon: '⚡', title: 'Blazing-Fast Checkout',
    desc: 'Process any payment — card, contactless, QR, or cash — in under 3 seconds. No lag, no spinners, no lost sales.',
  },
  {
    gradient: 'linear-gradient(90deg, #FF4F5E, #FFD23F)',
    icon: '📊', title: 'Live Analytics',
    desc: 'See revenue by hour, top-selling items, busiest staff, and trends — updated in real time, not end of day.',
  },
  {
    gradient: 'linear-gradient(90deg, #FFD23F, #7C3AED)',
    icon: '🔄', title: 'Multi-Location Sync',
    desc: 'One dashboard for every branch. Inventory, staff, menus, and reports all centralized and always in sync.',
  },
  {
    gradient: 'linear-gradient(90deg, #7C3AED, #FF4F5E)',
    icon: '🔌', title: '800+ Integrations',
    desc: 'Connect accounting, delivery platforms, loyalty apps, ecommerce, and payroll — POS Omni talks to everything.',
  },
  {
    gradient: 'linear-gradient(90deg, #FF4F5E, #FFD23F)',
    icon: '🔒', title: 'Bank-Grade Security',
    desc: 'PCI-DSS Level 1 certified. End-to-end encryption on every transaction. Your customers\' data stays safe, always.',
  },
  {
    gradient: 'linear-gradient(90deg, #FFD23F, #7C3AED)',
    icon: '🎧', title: '24/7 Live Support',
    desc: 'Real humans, real help — any time, any day. No bots, no tickets, no waiting until Monday morning.',
  },
]

/** Dashboard mockup data */
export const dashboardData = {
  totalRevenue: '$12,480',
  badge: '↑ 18% vs yesterday',
  subtitle: 'Across 3 locations · 247 transactions',
  locations: [
    { label: 'Downtown', pct: 78, value: '$4.8K', gradient: 'linear-gradient(90deg, #7C3AED, #FF4F5E)' },
    { label: 'Westside',  pct: 55, value: '$3.4K', gradient: 'linear-gradient(90deg, #FF4F5E, #FFD23F)' },
    { label: 'Airport',   pct: 68, value: '$4.2K', gradient: 'linear-gradient(90deg, #FFD23F, #7C3AED)' },
  ],
  transactions: [
    { icon: '🍕', bg: 'rgba(124,58,237,.2)', name: 'Table 12 — Dine In',  type: 'Restaurant · 2 min ago', amount: '$87.40'  },
    { icon: '👗', bg: 'rgba(255,79,94,.2)',  name: 'In-Store Purchase',    type: 'Retail · 5 min ago',    amount: '$145.00' },
    { icon: '💇', bg: 'rgba(255,210,63,.2)', name: 'Haircut + Color',      type: 'Salon · 8 min ago',     amount: '$120.00' },
  ],
}

/** Testimonials */
export const testimonials = [
  {
    stars: 5,
    text: '"We run 4 restaurants and POS Omni is the first system that actually keeps up. Orders fly to the kitchen instantly and end-of-night reports are a dream."',
    initials: 'M', gradient: 'linear-gradient(135deg, #7C3AED, #FF4F5E)',
    name: 'Maria Santos', biz: 'Owner, Fuego Group · Restaurant Chain',
  },
  {
    stars: 5,
    text: '"Switched from our old retail POS and never looked back. Inventory syncs across both stores automatically. I can\'t believe I managed without it."',
    initials: 'J', gradient: 'linear-gradient(135deg, #FF4F5E, #FFD23F)',
    name: 'James Okafor', biz: 'Founder, Stride Sneakers · Retail',
  },
  {
    stars: 5,
    text: '"Running a salon used to mean juggling three apps. Now it\'s one screen: bookings, payments, and tips all in one place. My front desk loves it."',
    initials: 'L', gradient: 'linear-gradient(135deg, #FFD23F, #7C3AED)',
    name: 'Layla Haddad', biz: 'Founder, Luxe Salon · Beauty & Wellness',
  },
]

/** Pricing plans — see extended version below */

/** Dashboard checklist items */
export const dashboardChecklist = [
  'Revenue by location, channel, and staff member',
  'Inventory alerts before you run out',
  'Compare today vs. last week, month, or year',
  'Export reports in one click for your accountant',
]

/** Feature categories (for FeaturesView) */
export const featureCategories = [
  {
    icon: '💳', title: 'Payments & Checkout', color: '#7C3AED',
    subtitle: 'Accept any payment, anywhere, in seconds.',
    items: [
      { name: 'Card & Contactless', desc: 'Visa, Mastercard, Amex, Apple Pay, Google Pay' },
      { name: 'QR Code Payments', desc: 'Let customers scan and pay from their phone' },
      { name: 'Split Bills', desc: 'Split by item, by amount, or evenly across guests' },
      { name: 'Offline Mode', desc: 'Keep selling even when your internet drops' },
      { name: 'Tipping Prompts', desc: 'Customizable tip screens at checkout' },
      { name: 'Refunds & Voids', desc: 'Process returns and corrections in one tap' },
    ],
  },
  {
    icon: '📦', title: 'Inventory Management', color: '#FF4F5E',
    subtitle: 'Always know what you have, before you need it.',
    items: [
      { name: 'Real-Time Stock', desc: 'Inventory updates the moment a sale is made' },
      { name: 'Low-Stock Alerts', desc: 'Get notified before you run out of key items' },
      { name: 'Multi-Location Sync', desc: 'One view of stock across all your branches' },
      { name: 'Supplier Management', desc: 'Track vendors and automate purchase orders' },
      { name: 'Barcode & SKU', desc: 'Scan or manually enter products for fast lookup' },
      { name: 'Expiry Tracking', desc: 'Flag perishable items before they expire' },
    ],
  },
  {
    icon: '👥', title: 'Staff & Scheduling', color: '#FFD23F',
    subtitle: 'Your team, managed without the chaos.',
    items: [
      { name: 'Role Permissions', desc: 'Control what each staff member can see and do' },
      { name: 'Clock-In / Out', desc: 'Built-in time tracking from the POS terminal' },
      { name: 'Commission Tracking', desc: 'Automatically calculate sales-based commissions' },
      { name: 'Shift Scheduling', desc: 'Plan shifts and manage availability in one place' },
      { name: 'Performance Reports', desc: 'See top sellers and slowest hours per employee' },
      { name: 'PIN or Card Login', desc: 'Fast, secure staff authentication at the terminal' },
    ],
  },
  {
    icon: '📊', title: 'Analytics & Reporting', color: '#7C3AED',
    subtitle: 'Data that tells you what to do next.',
    items: [
      { name: 'Live Revenue Dashboard', desc: 'Watch sales come in across all locations in real time' },
      { name: 'Hourly Heatmaps', desc: 'See your busiest hours and plan staffing accordingly' },
      { name: 'Product Performance', desc: 'Know your best sellers and worst movers instantly' },
      { name: 'Custom Date Ranges', desc: 'Compare any period vs any other — day, week, year' },
      { name: 'Export to CSV / PDF', desc: 'One-click export for your accountant or reports' },
      { name: 'Tax Summaries', desc: 'Automatic tax breakdowns by region and product type' },
    ],
  },
]

/** Integration tools list */
export const integrationTools = [
  'QuickBooks', 'Xero', 'Shopify', 'WooCommerce', 'Uber Eats',
  'DoorDash', 'Square', 'Mailchimp', 'Stripe', 'PayPal',
  'Slack', 'Zapier', 'Google Analytics', 'Twilio', 'HubSpot',
  'Lightspeed', 'Toast', 'Deputy', 'Gusto', 'FreshBooks',
]

/** Pricing plans with annual prices */
export const plans = [
  {
    name: 'Starter', price: '$49', annualPrice: '$39', period: '/ month · 1 location',
    featured: false, badge: null,
    nameColor: '#7C3AED',
    features: ['Unlimited transactions', 'Basic analytics', 'Email support', '2 staff accounts', '1 location'],
    cta: 'Get Started',
  },
  {
    name: 'Growth', price: '$129', annualPrice: '$99', period: '/ month · up to 5 locations',
    featured: true, badge: 'Most Popular',
    nameColor: null,
    features: ['Everything in Starter', 'Live analytics dashboard', '24/7 phone support', 'Unlimited staff accounts', '800+ integrations', 'Up to 5 locations'],
    cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise', price: 'Custom', annualPrice: 'Custom', period: '/ month · unlimited locations',
    featured: false, badge: null,
    nameColor: '#FF4F5E',
    features: ['Everything in Growth', 'Dedicated account manager', 'Custom integrations', 'SLA guarantee', 'Unlimited locations'],
    cta: 'Contact Sales',
  },
]

/** Comparison table rows */
export const comparisonRows = [
  { feature: 'Locations',             values: ['1', 'Up to 5', 'Unlimited'] },
  { feature: 'Staff accounts',        values: ['2', 'Unlimited', 'Unlimited'] },
  { feature: 'Transactions / month',  values: ['Unlimited', 'Unlimited', 'Unlimited'] },
  { feature: 'Live analytics',        values: [false, true, true] },
  { feature: 'Inventory management',  values: [true, true, true] },
  { feature: 'Integrations',          values: ['10', '800+', 'Custom'] },
  { feature: '24/7 phone support',    values: [false, true, true] },
  { feature: 'Dedicated manager',     values: [false, false, true] },
  { feature: 'Custom SLA',            values: [false, false, true] },
  { feature: 'Commission tracking',   values: [false, true, true] },
  { feature: 'Multi-currency',        values: [false, true, true] },
  { feature: 'API access',            values: [false, false, true] },
]

/** Pricing FAQs */
export const pricingFaqs = [
  {
    q: 'Is there a free trial?',
    a: 'Yes — every plan starts with a 30-day free trial, no credit card required. You get full access to all features in your chosen plan.',
  },
  {
    q: 'Can I change plans later?',
    a: 'Absolutely. You can upgrade, downgrade, or cancel at any time. Upgrades take effect immediately and downgrades kick in at the next billing cycle.',
  },
  {
    q: 'Are there any setup or hidden fees?',
    a: 'None. The price you see is the price you pay. Hardware is sold separately, but there are no onboarding fees, cancellation fees, or transaction fees on top of your plan.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards, ACH bank transfers, and can arrange invoicing for Enterprise plans.',
  },
  {
    q: 'Do you offer discounts for non-profits or schools?',
    a: 'Yes — reach out to our sales team and we\'ll work out a custom rate. We support verified non-profits with up to 30% off.',
  },
  {
    q: 'What hardware does POS Omni work with?',
    a: 'POS Omni runs on iPad, Android tablets, and our proprietary Omni Terminal. It also works on most Windows desktops via our web app.',
  },
]

/** Contact form options */
export const industryOptions = [
  'Restaurant / Food & Beverage',
  'Retail',
  'Beauty & Wellness / Salon',
  'Fitness / Gym / Studio',
  'Café / Bar',
  'Events & Venues',
  'Other',
]

export const locationOptions = ['1', '2–5', '6–20', '20+']

/** Privacy Policy sections */
export const privacySections = [
  {
    title: 'Information We Collect',
    body: 'We collect information you provide directly — such as your name, business details, email, and payment information — as well as data generated through your use of POS Omni, including transaction records, device information, and usage analytics.',
  },
  {
    title: 'How We Use Your Information',
    body: 'Your information is used to operate and improve the service, process payments, provide customer support, send service updates, and comply with legal obligations. We never sell your personal data to third parties.',
  },
  {
    title: 'Data Sharing & Disclosure',
    body: 'We share data only with trusted processors (payment networks, hosting providers, and integration partners you enable) under strict contractual safeguards, or when required by law.',
  },
  {
    title: 'Data Security',
    body: 'POS Omni is PCI-DSS Level 1 certified. All transactions are protected with end-to-end encryption, and data at rest is encrypted using AES-256. Access is restricted on a least-privilege basis.',
  },
  {
    title: 'Your Rights',
    body: 'You may access, correct, export, or delete your personal data at any time. To exercise these rights, contact our privacy team at privacy@posomni.com.',
  },
  {
    title: 'Cookies & Tracking',
    body: 'We use essential cookies to keep you signed in and optional analytics cookies to understand product usage. You can manage your preferences in your account settings.',
  },
]

/** Terms of Service sections */
export const termsSections = [
  {
    title: 'Acceptance of Terms',
    body: 'By accessing or using POS Omni, you agree to be bound by these Terms of Service and all applicable laws. If you do not agree, you may not use the service.',
  },
  {
    title: 'Use of the Service',
    body: 'You agree to use POS Omni only for lawful business purposes. You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account.',
  },
  {
    title: 'Subscriptions & Billing',
    body: 'Paid plans are billed in advance on a monthly or annual basis. Fees are non-refundable except as required by law. You may upgrade, downgrade, or cancel your plan at any time from your dashboard.',
  },
  {
    title: 'Acceptable Use',
    body: 'You may not misuse the service, attempt to disrupt it, reverse-engineer any part of it, or use it to process fraudulent or illegal transactions. We reserve the right to suspend accounts that violate these terms.',
  },
  {
    title: 'Intellectual Property',
    body: 'POS Omni and all related software, branding, and content are the property of POS Omni Inc. Your business data remains yours — we claim no ownership over it.',
  },
  {
    title: 'Limitation of Liability',
    body: 'POS Omni is provided "as is." To the maximum extent permitted by law, we are not liable for indirect, incidental, or consequential damages arising from your use of the service.',
  },
  {
    title: 'Changes to These Terms',
    body: 'We may update these terms from time to time. Material changes will be communicated by email or in-app notice at least 30 days before they take effect.',
  },
]

/** Support resource cards */
export const supportResources = [
  { icon: '📚', title: 'Help Center', desc: 'Browse hundreds of step-by-step guides and tutorials covering every feature.', action: 'Post your Problem', type: 'form' },
  { icon: '💬', title: 'Live Chat', desc: 'Chat with a real support specialist 24/7 — no bots, no waiting in line.', action: 'Start Chat', type: 'chat' },
  { icon: '📞', title: 'Phone Support', desc: 'Talk to our team any time, any day. Call +1 (800) 555-0199.', action: 'Call Now', type: 'phone' },
  // { icon: '🎥', title: 'Video Tutorials', desc: 'Watch quick walkthroughs to set up and master POS Omni in minutes.', action: 'Watch Now' },
]

/** WhatsApp support number (international format, digits only) */
export const supportWhatsApp = '18005550199'

/** Support contact channels / details */
export const supportChannels = [
  { icon: '📧', label: 'Email', value: 'support@posomni.com', note: 'Replies within 2 hours' },
  { icon: '📞', label: 'Phone', value: '+1 (800) 555-0199', note: 'Available 24/7' },
  { icon: '💬', label: 'WhatsApp', value: '+1 (800) 555-0199', note: 'Fastest response' },
  { icon: '🏢', label: 'Head Office', value: '500 Market St, San Francisco, CA', note: 'Mon–Fri, 9am–6pm PST' },
]

/** Problem categories for the support form */
export const supportTopics = [
  'Payments & Checkout',
  'Hardware & Devices',
  'Inventory & Stock',
  'Account & Billing',
  'Integrations & API',
  'Other',
]

/** Support form priority levels */
export const supportPriorities = ['Low', 'Medium', 'High', 'Urgent']

/** Support FAQs */
export const supportFaqs = [
  {
    q: 'How do I get started with POS Omni?',
    a: 'Sign up for a free 30-day trial, choose your plan, and follow our guided onboarding. Most businesses are up and running in under 10 minutes.',
  },
  {
    q: 'What are your support hours?',
    a: 'Our support team is available 24 hours a day, 7 days a week, including holidays — by chat and phone.',
  },
  {
    q: 'Do you offer onboarding help?',
    a: 'Yes. Growth and Enterprise plans include guided onboarding, and Enterprise customers get a dedicated account manager.',
  },
  {
    q: 'How do I reset my password?',
    a: 'Click "Forgot password" on the login screen and follow the email instructions. For account lockouts, contact support directly.',
  },
]

/** System status — services */
export const statusServices = [
  { name: 'Payments & Checkout', status: 'operational' },
  { name: 'Dashboard & Analytics', status: 'operational' },
  { name: 'Inventory Sync', status: 'operational' },
  { name: 'Integrations API', status: 'operational' },
  { name: 'Mobile Apps', status: 'operational' },
  { name: 'Customer Support', status: 'operational' },
]

/** System status — recent incidents */
export const statusIncidents = [
  {
    date: 'June 12, 2026',
    title: 'Brief delay in analytics refresh',
    resolved: true,
    detail: 'Some dashboards experienced a 4-minute delay in live data. Resolved at 14:32 UTC. No transaction data was affected.',
  },
  {
    date: 'May 28, 2026',
    title: 'Scheduled maintenance — Integrations API',
    resolved: true,
    detail: 'Planned upgrade to our integrations layer completed successfully with no downtime to core services.',
  },
]
