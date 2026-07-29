import { Dealer, DealerTeamMember, DealerLead, DealerPromotion, DealerAnalytics } from '../types';

export const INITIAL_DEALER_BUSINESSES: Dealer[] = [
  {
    id: 'dealer-1',
    name: 'Crown Motors Ltd',
    type: 'Enterprise Dealer',
    location: 'Mombasa Road, Nairobi',
    county: 'Nairobi',
    verifiedSince: '2019',
    rating: 4.9,
    reviewsCount: 142,
    activeListingsCount: 18,
    completedEscrowDeals: 84,
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=200',
    coverBanner: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
    badges: ['Gold Enterprise Verified', 'KRA Tax Compliant', 'NTSA TIMS Direct Link', 'Escrow Enabled'],
    phone: '+254 711 000 111',
    email: 'sales@crownmotors.co.ke',
    website: 'https://crownmotors.co.ke',
    kraPin: 'P051290381Z',
    responseTime: '< 10 mins',
    description: 'Premier foreign import dealership specializing in luxury SUVs, Toyota Land Cruisers, German sedans, and verified commercial fleets.',
    address: 'Crown Heights Plaza, Mombasa Road Yard 4B, Nairobi',
    subscriptionTier: 'Gold Enterprise',
    subscriptionStatus: 'Active',
    subscriptionExpiry: '2027-01-15',
    maxListingsLimit: 100,
    featuredListingsUsed: 8,
    featuredListingsLimit: 15
  },
  {
    id: 'dealer-2',
    name: 'Rift Valley Auto Hub',
    type: 'Enterprise Dealer',
    location: 'Nakuru Town, Nakuru',
    county: 'Nakuru',
    verifiedSince: '2021',
    rating: 4.8,
    reviewsCount: 88,
    activeListingsCount: 12,
    completedEscrowDeals: 45,
    logo: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=200',
    coverBanner: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200',
    badges: ['Silver Tier Verified', '4x4 Specialist Yard', 'NTSA Approved'],
    phone: '+254 722 333 444',
    email: 'info@rvautohub.co.ke',
    website: 'https://rvautohub.co.ke',
    kraPin: 'P051988231A',
    responseTime: '< 20 mins',
    description: 'Rift Valley’s top dealership for rugged off-road double cabs, Toyota Prados, agricultural pickups, and Subaru AWDs.',
    address: 'Highway Avenue, Opposite Westside Mall, Nakuru',
    subscriptionTier: 'Silver',
    subscriptionStatus: 'Active',
    subscriptionExpiry: '2026-11-30',
    maxListingsLimit: 35,
    featuredListingsUsed: 3,
    featuredListingsLimit: 5
  },
  {
    id: 'dealer-3',
    name: 'Coastal Premium Imports',
    type: 'Enterprise Dealer',
    location: 'Nyali, Mombasa',
    county: 'Mombasa',
    verifiedSince: '2020',
    rating: 4.85,
    reviewsCount: 64,
    activeListingsCount: 9,
    completedEscrowDeals: 32,
    logo: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=200',
    coverBanner: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200',
    badges: ['Port Direct Exporter', 'KRA Duty Audit Passed', 'Escrow Enabled'],
    phone: '+254 733 555 666',
    email: 'sales@coastalimports.co.ke',
    website: 'https://coastalimports.co.ke',
    kraPin: 'P051443321B',
    responseTime: '< 15 mins',
    description: 'Direct port import specialists based in Mombasa. Fresh Japanese & UK auctions cleared directly with guaranteed zero saltwater rust.',
    address: 'Links Road, Nyali Yard 12, Mombasa',
    subscriptionTier: 'Silver',
    subscriptionStatus: 'Active',
    subscriptionExpiry: '2026-10-15',
    maxListingsLimit: 35,
    featuredListingsUsed: 2,
    featuredListingsLimit: 5
  }
];

export const INITIAL_DEALER_TEAM: DealerTeamMember[] = [
  {
    id: 'team-1',
    dealerId: 'dealer-1',
    name: 'Samuel Mwaura',
    role: 'Owner / Principal',
    email: 's.mwaura@crownmotors.co.ke',
    phone: '+254 711 000 111',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    assignedLeadsCount: 14,
    closedDealsCount: 48,
    active: true
  },
  {
    id: 'team-2',
    dealerId: 'dealer-1',
    name: 'Grace Wanjiku',
    role: 'Sales Manager',
    email: 'grace@crownmotors.co.ke',
    phone: '+254 711 000 222',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    assignedLeadsCount: 22,
    closedDealsCount: 31,
    active: true
  },
  {
    id: 'team-3',
    dealerId: 'dealer-1',
    name: 'Brian Otieno',
    role: 'Senior Sales Agent',
    email: 'brian@crownmotors.co.ke',
    phone: '+254 711 000 333',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    assignedLeadsCount: 18,
    closedDealsCount: 19,
    active: true
  }
];

export const INITIAL_DEALER_LEADS: DealerLead[] = [
  {
    id: 'lead-101',
    dealerId: 'dealer-1',
    vehicleId: 'v1',
    vehicleTitle: '2021 Toyota Land Cruiser Prado TX-L 2.8L',
    customerName: 'Dr. Kevin Kiprop',
    customerPhone: '+254 722 990 011',
    customerEmail: 'kkiprop@health.go.ke',
    source: 'Escrow Negotiation',
    status: 'Deposit Paid',
    assignedToName: 'Grace Wanjiku',
    notes: 'Offered Ksh 7,200,000 via M-Pesa Escrow. Inspection passed with 96/100.',
    offeredPrice: 7200000,
    createdAt: '2026-07-28',
    lastFollowUp: 'Today 11:30 AM'
  },
  {
    id: 'lead-102',
    dealerId: 'dealer-1',
    vehicleId: 'v6',
    vehicleTitle: '2018 Mercedes-Benz E250 AMG Line 2.0L',
    customerName: 'Anita Cherono',
    customerPhone: '+254 733 441 122',
    customerEmail: 'anita.c@lawchambers.co.ke',
    source: 'Test Drive Booking',
    status: 'Test Drive Scheduled',
    assignedToName: 'Brian Otieno',
    notes: 'Scheduled test drive at Mombasa Road Showroom on Saturday 10:00 AM.',
    offeredPrice: 4800000,
    createdAt: '2026-07-27',
    lastFollowUp: 'Yesterday'
  },
  {
    id: 'lead-103',
    dealerId: 'dealer-1',
    vehicleId: 'v3',
    vehicleTitle: '2020 Mazda CX-5 2.2d L Package AWD',
    customerName: 'Daniel Omondi',
    customerPhone: '+254 701 882 334',
    customerEmail: 'domondi@techhub.africa',
    source: 'Marketplace Listing',
    status: 'In Contact',
    assignedToName: 'Grace Wanjiku',
    notes: 'Inquired about loan pre-approval with Equity Bank option.',
    createdAt: '2026-07-29',
    lastFollowUp: 'Today 09:15 AM'
  },
  {
    id: 'lead-104',
    dealerId: 'dealer-1',
    vehicleId: 'v2',
    vehicleTitle: '2019 Subaru Outback 2.5i EyeSight Limited',
    customerName: 'Hassan Mohamed',
    customerPhone: '+254 712 554 112',
    customerEmail: 'hassan@mombasatrading.co.ke',
    source: 'Live Chat',
    status: 'New Lead',
    assignedToName: 'Samuel Mwaura',
    notes: 'Asking if trade-in of 2015 Subaru Forester is accepted.',
    createdAt: '2026-07-29',
    lastFollowUp: 'Just now'
  }
];

export const INITIAL_DEALER_PROMOTIONS: DealerPromotion[] = [
  {
    id: 'promo-1',
    dealerId: 'dealer-1',
    vehicleId: 'v1',
    vehicleTitle: '2021 Toyota Land Cruiser Prado TX-L 2.8L',
    type: 'Top of Search Boost',
    durationDays: 7,
    startDate: '2026-07-25',
    endDate: '2026-08-01',
    costKsh: 5000,
    impressionsCount: 14200,
    clicksCount: 890,
    status: 'Active'
  },
  {
    id: 'promo-2',
    dealerId: 'dealer-1',
    vehicleId: 'v6',
    vehicleTitle: '2018 Mercedes-Benz E250 AMG Line 2.0L',
    type: 'Featured Showroom Badge',
    durationDays: 14,
    startDate: '2026-07-20',
    endDate: '2026-08-03',
    costKsh: 8500,
    impressionsCount: 22100,
    clicksCount: 1420,
    status: 'Active'
  }
];

export const INITIAL_DEALER_ANALYTICS: DealerAnalytics = {
  totalViews30Days: 48920,
  totalLeads30Days: 142,
  conversionRate: 6.8,
  averageDaysToSell: 14,
  totalInventoryValue: 124500000, // 124.5M Ksh
  topPerformingMake: 'Toyota (Prado & LC)',
  viewsByCounty: [
    { county: 'Nairobi', views: 24500 },
    { county: 'Kiambu', views: 8900 },
    { county: 'Mombasa', views: 6200 },
    { county: 'Nakuru', views: 5100 },
    { county: 'Machakos', views: 4220 }
  ]
};
