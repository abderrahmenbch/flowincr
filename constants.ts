import { BMCData } from './types';

// Parsing the provided Flowin CRM JSON logic into the 9 BMC building blocks.
// COLORS UPDATED TO BRAND PALETTE:
// - Emerald (Green): Core Value & Money (Logo Primary)
// - Slate (Grey/Blue): Infrastructure & Logic (Logo Secondary)
// - Orange (Sand/Peach): Customer & Human side (Logo Accent)

export const FLOWIN_BMC_DATA: BMCData = {
  keyPartners: {
    id: 'kp',
    title: 'Key Partners',
    icon: 'Handshake',
    description: 'Network of suppliers and partners that make the business model work.',
    color: 'slate',
    items: [
      { id: 'kp1', text: 'Logistics/Delivery Providers', subtext: 'Critical for COD fulfillment validation' },
      { id: 'kp2', text: 'Meta (WhatsApp/FB/Insta)', subtext: 'Core platform infrastructure dependency' },
      { id: 'kp3', text: 'Influencers & Content Creators', subtext: 'For "Day 3" launch and ongoing growth' }
    ]
  },
  keyActivities: {
    id: 'ka',
    title: 'Key Activities',
    icon: 'Activity',
    description: 'Most important things the company must do to make its business model work.',
    color: 'slate',
    items: [
      { id: 'ka1', text: 'Platform Development', subtext: 'Unified inbox, Voice-to-text, Analytics' },
      { id: 'ka2', text: 'COD Automation Logic', subtext: 'Reducing return rates algorithmically' },
      { id: 'ka3', text: 'Content Marketing', subtext: 'TikTok launch, Educational reels' },
      { id: 'ka4', text: 'Customer Support', subtext: 'Handling the "Older User Mode" & onboarding' }
    ]
  },
  keyResources: {
    id: 'kr',
    title: 'Key Resources',
    icon: 'Database',
    description: 'Most important assets required to make a business model work.',
    color: 'slate',
    items: [
      { id: 'kr1', text: 'Template Library', subtext: '50+ Arabic/French smart auto-replies' },
      { id: 'kr2', text: 'Tech Stack', subtext: 'WhatsApp Business API Integration' },
      { id: 'kr3', text: 'Brand Assets', subtext: 'AIDA Landing pages, Ad scripts' }
    ]
  },
  valuePropositions: {
    id: 'vp',
    title: 'Value Propositions',
    icon: 'Gift',
    description: 'The bundle of products and services that create value for a specific customer segment.',
    color: 'emerald',
    items: [
      { id: 'vp1', text: 'Unified Inbox', subtext: 'WA + IG + Messenger in one place' },
      { id: 'vp2', text: 'Reduce COD Returns', subtext: 'Automated confirmations & follow-ups' },
      { id: 'vp3', text: 'Never Lose Leads', subtext: 'Auto-save info from chats to database' },
      { id: 'vp4', text: 'Zero Tech Barrier', subtext: '"Older User Mode" & Simple setup' },
      { id: 'vp5', text: 'Language Localization', subtext: 'Darja/French/Arabic specific templates' }
    ]
  },
  customerRelationships: {
    id: 'cr',
    title: 'Customer Relationships',
    icon: 'Heart',
    description: 'Types of relationships a company establishes with specific customer segments.',
    color: 'orange',
    items: [
      { id: 'cr1', text: 'Automated Assistance', subtext: 'Smart replies & auto-follow ups' },
      { id: 'cr2', text: 'Self-Service', subtext: '1-Minute Activation Guarantee' },
      { id: 'cr3', text: 'Community/Support', subtext: '7-Day No Chaos Promise' }
    ]
  },
  channels: {
    id: 'ch',
    title: 'Channels',
    icon: 'Share2',
    description: 'How a company communicates with and reaches its customer segments.',
    color: 'orange',
    items: [
      { id: 'ch1', text: 'TikTok', subtext: 'Viral launch campaigns' },
      { id: 'ch2', text: 'Direct WhatsApp Flow', subtext: 'Greeting -> Signup -> QR -> Upsell' },
      { id: 'ch3', text: 'Social Ads', subtext: 'Targeting "Lost client" pain points' }
    ]
  },
  customerSegments: {
    id: 'cs',
    title: 'Customer Segments',
    icon: 'Users',
    description: 'Different groups of people or organizations an enterprise aims to reach and serve.',
    color: 'orange',
    items: [
      { id: 'cs1', text: 'Online Sellers', subtext: 'Primary: Need COD management' },
      { id: 'cs2', text: 'Freelancers', subtext: 'Need organization & project tracking' },
      { id: 'cs3', text: 'Micro-Business Owners', subtext: 'Non-tech savvy, need simplicity' }
    ]
  },
  costStructure: {
    id: 'cst',
    title: 'Cost Structure',
    icon: 'Wallet',
    description: 'All costs incurred to operate a business model.',
    color: 'slate',
    items: [
      { id: 'cst1', text: 'API Costs', subtext: 'WhatsApp Business API usage fees' },
      { id: 'cst2', text: 'Development', subtext: 'Engineering & Maintenance' },
      { id: 'cst3', text: 'Marketing', subtext: 'Ad spend & Influencer partnerships' }
    ]
  },
  revenueStreams: {
    id: 'rs',
    title: 'Revenue Streams',
    icon: 'DollarSign',
    description: 'The cash a company generates from each customer segment.',
    color: 'emerald',
    items: [
      { id: 'rs1', text: 'Freemium (0 DZD)', subtext: 'Lead magnet: 100 contacts, WA only' },
      { id: 'rs2', text: 'Starter (1,900 DZD)', subtext: 'Unlimited contacts, Voice-to-text' },
      { id: 'rs3', text: 'Pro (3,900 DZD)', subtext: 'Multi-channel, COD automation, Team (2)' },
      { id: 'rs4', text: 'Business (6,900 DZD)', subtext: '5 Seats, Priority Support, Account Manager' }
    ]
  }
};