export interface Vehicle {
  id: string;
  title: string;
  make: string;
  model: string;
  year: number;
  price: number;
  marketPriceAvg?: number;
  mileage: number;
  fuelType: 'Diesel' | 'Petrol' | 'Hybrid' | 'Electric';
  transmission: 'Automatic' | 'Manual' | 'CVT Automatic';
  driveType?: '2WD' | '4WD' | 'AWD';
  bodyStyle?: 'SUV' | 'Sedan' | 'Hatchback' | 'Pickup' | 'Wagon' | 'Van/Minibus';
  condition?: 'Foreign Used' | 'Locally Used' | 'Brand New';
  location: string;
  county: string;
  color?: string;
  engineSize?: string;
  sellerType: 'Verified Dealer' | 'Private Seller';
  sellerName: string;
  sellerRating: number;
  verified: boolean;
  inspectionPassed: boolean;
  inspectionReportId?: string;
  escrowEligible: boolean;
  financeAvailable: boolean;
  isAuction?: boolean;
  auctionEndsAt?: string;
  currentBid?: number;
  image: string;
  additionalImages?: string[];
  description?: string;
  features?: string[];
  listingFreshness: string;
  responseTime?: string;
}

export interface BidRecord {
  id: string;
  bidderName: string;
  bidderLocation?: string;
  amount: number;
  timestamp: string;
  status: 'Highest Bid' | 'Outbid' | 'Winning';
}

export interface AuctionSession {
  id: string;
  vehicleId: string;
  vehicleTitle: string;
  vehicle: Vehicle;
  sellerId: string;
  sellerName: string;
  sellerType: 'Verified Dealer' | 'Private Seller';
  category: 'Bank Repossession' | 'Direct Import' | 'Fleet Clearance' | 'Dealer Clearance';
  status: 'Upcoming' | 'Live' | 'Ended' | 'Awaiting Settlement';
  startingPrice: number;
  reservePrice: number;
  currentBid: number;
  buyoutPrice?: number;
  minimumIncrement: number;
  startsAt: string;
  endsAt: string;
  totalBidsCount: number;
  uniqueBiddersCount: number;
  reserveMet: boolean;
  bidHistory: BidRecord[];
  termsAndConditions: string[];
}

export interface SavedSearch {
  id: string;
  title: string;
  filters: Record<string, any>;
  notifyOnPriceDrop: boolean;
  notifyOnNewListing: boolean;
  createdAt: string;
}

export interface Dealer {
  id: string;
  name: string;
  type?: 'Enterprise Dealer' | 'Private Seller';
  location: string;
  county: string;
  verifiedSince: string;
  rating: number;
  reviewsCount: number;
  activeListingsCount: number;
  completedEscrowDeals?: number;
  logo: string;
  coverBanner?: string;
  badges: string[];
  phone: string;
  email: string;
  responseTime?: string;
  description?: string;
  address?: string;
  website?: string;
  kraPin?: string;
  subscriptionTier?: 'Bronze' | 'Silver' | 'Gold Enterprise';
  subscriptionStatus?: 'Active' | 'Renewal Pending' | 'Trial';
  subscriptionExpiry?: string;
  maxListingsLimit?: number;
  featuredListingsUsed?: number;
  featuredListingsLimit?: number;
}

export interface DealerTeamMember {
  id: string;
  dealerId: string;
  name: string;
  role: 'Owner / Principal' | 'Sales Manager' | 'Senior Sales Agent' | 'Inventory Specialist';
  email: string;
  phone: string;
  avatar: string;
  assignedLeadsCount: number;
  closedDealsCount: number;
  active: boolean;
}

export interface DealerLead {
  id: string;
  dealerId: string;
  vehicleId?: string;
  vehicleTitle: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  source: 'Marketplace Listing' | 'Escrow Negotiation' | 'Test Drive Booking' | 'Finance Pre-Approval' | 'Live Chat';
  status: 'New Lead' | 'In Contact' | 'Test Drive Scheduled' | 'Deposit Paid' | 'Sale Closed' | 'Lost';
  assignedToName?: string;
  notes?: string;
  offeredPrice?: number;
  createdAt: string;
  lastFollowUp: string;
}

export interface DealerPromotion {
  id: string;
  dealerId: string;
  vehicleId: string;
  vehicleTitle: string;
  type: 'Top of Search Boost' | 'Featured Showroom Badge' | 'Sponsored Homepage Banner' | 'Social Media Blast';
  durationDays: number;
  startDate: string;
  endDate: string;
  costKsh: number;
  impressionsCount: number;
  clicksCount: number;
  status: 'Active' | 'Scheduled' | 'Expired';
}

export interface DealerAnalytics {
  totalViews30Days: number;
  totalLeads30Days: number;
  conversionRate: number;
  averageDaysToSell: number;
  totalInventoryValue: number;
  topPerformingMake: string;
  viewsByCounty: { county: string; views: number }[];
}

export interface EscrowTransaction {
  id: string;
  vehicleId: string;
  vehicleTitle: string;
  amount: number;
  buyerName: string;
  sellerName: string;
  status: 'Deposit Deposited' | 'Inspection Scheduled' | 'Inspection Approved' | 'Title Transfer' | 'Completed';
  step: number;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'seller';
  text: string;
  timestamp: string;
  vehicleTitle?: string;
}

export interface Mechanic {
  id: string;
  name: string;
  avatar: string;
  companyName: string;
  title: string;
  counties: string[];
  rating: number;
  reviewsCount: number;
  inspectionsCompleted: number;
  baseFee: number;
  specializations: string[];
  certifications: string[];
  yearsExperience: number;
  bio: string;
  phone: string;
  email: string;
  availableDays: string[];
  verified: boolean;
}

export interface InspectionCategoryDetail {
  score: number;
  status: 'Pass' | 'Attention' | 'Fail';
  notes: string;
}

export interface InspectionReport {
  id: string;
  bookingId: string;
  vehicleId?: string;
  vehicleTitle: string;
  vehicleLocation?: string;
  mechanicId: string;
  mechanicName: string;
  mechanicCompany?: string;
  overallScore: number;
  verdict: 'Passed (Clean Certification)' | 'Minor Issues Noted' | 'Failed (Major Defects)';
  vinVerified: boolean;
  chassisVerified: boolean;
  logbookOwnerMatch: boolean;
  inspectionDate: string;
  categoryScores: {
    engineAndDrivetrain: InspectionCategoryDetail;
    transmissionAndClutch: InspectionCategoryDetail;
    suspensionAndSteering: InspectionCategoryDetail;
    brakesAndTires: InspectionCategoryDetail;
    electricalAndDiagnostics: InspectionCategoryDetail;
    bodyworkAndChassisFrame: InspectionCategoryDetail;
    interiorAndHVAC: InspectionCategoryDetail;
  };
  obdDiagnosticCodes: string[];
  inspectorSummary: string;
  reportPdfUrl?: string;
  photos: string[];
}

export interface InspectionBooking {
  id: string;
  vehicleId?: string;
  vehicleTitle: string;
  vehicleLocation: string;
  buyerName: string;
  buyerPhone: string;
  buyerEmail: string;
  mechanicId: string;
  mechanicName: string;
  scheduledDate: string;
  scheduledTime: string;
  packageType: '50-Point Essential' | '150-Point Comprehensive' | 'VIP Import Audit';
  totalFee: number;
  platformCommission: number;
  netMechanicFee: number;
  status: 'Pending Mechanic Confirmation' | 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
  paymentStatus: 'Escrow Held' | 'Released to Mechanic' | 'Refunded';
  reportId?: string;
  createdAt: string;
}

export interface InspectionPayment {
  id: string;
  bookingId: string;
  mechanicId: string;
  mechanicName: string;
  buyerName: string;
  vehicleTitle: string;
  grossAmount: number;
  kayadCommission: number;
  mechanicPayout: number;
  status: 'Held in Escrow' | 'Released' | 'Refunded';
  payoutRef: string;
  timestamp: string;
}

export interface InspectionRating {
  id: string;
  mechanicId: string;
  bookingId: string;
  buyerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'buyer' | 'dealer' | 'mechanic' | 'admin';
  avatar: string;
  unreadMessagesCount?: number;
  unreadNotificationsCount?: number;
}

