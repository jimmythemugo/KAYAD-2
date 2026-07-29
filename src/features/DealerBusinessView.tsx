import React, { useState, useMemo } from 'react';
import { Vehicle, Dealer, DealerTeamMember, DealerLead, DealerPromotion, DealerAnalytics } from '../types';
import { 
  INITIAL_DEALER_BUSINESSES, 
  INITIAL_DEALER_TEAM, 
  INITIAL_DEALER_LEADS, 
  INITIAL_DEALER_PROMOTIONS, 
  INITIAL_DEALER_ANALYTICS 
} from '../data/mockDealersData';
import { 
  Building2, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  Car, 
  Sparkles, 
  DollarSign, 
  BarChart3, 
  PlusCircle, 
  Search, 
  Filter, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Award, 
  Lock, 
  Zap, 
  Star, 
  Clock, 
  ChevronRight, 
  X, 
  UserCheck, 
  Tag, 
  Send, 
  Flame, 
  Globe, 
  FileText, 
  Layers, 
  Crown, 
  Megaphone, 
  Edit3, 
  Trash2, 
  Check, 
  ArrowUpRight,
  Eye,
  Calendar,
  MessageSquare,
  Shield
} from 'lucide-react';
import { 
  PageHeader, 
  StatWidget, 
  Card, 
  CardHeader, 
  CardTitle, 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell, 
  Badge, 
  Button, 
  Input, 
  LazyImage 
} from '../components/ui';

interface DealerBusinessViewProps {
  vehicles: Vehicle[];
  onAddVehicle?: (vehicle: Vehicle) => void;
  onQuickViewVehicle?: (v: Vehicle) => void;
  onStartEscrow?: (v: Vehicle) => void;
}

export const DealerBusinessView: React.FC<DealerBusinessViewProps> = ({
  vehicles,
  onAddVehicle,
  onQuickViewVehicle,
  onStartEscrow
}) => {
  // Mode: Enterprise Dealer Suite vs Private Individual Seller Workflow
  const [portalMode, setPortalMode] = useState<'enterprise' | 'private'>('enterprise');

  // Enterprise Dealer State
  const [dealers, setDealers] = useState<Dealer[]>(INITIAL_DEALER_BUSINESSES);
  const [currentDealer, setCurrentDealer] = useState<Dealer>(INITIAL_DEALER_BUSINESSES[0]);
  const [teamMembers, setTeamMembers] = useState<DealerTeamMember[]>(INITIAL_DEALER_TEAM);
  const [leads, setLeads] = useState<DealerLead[]>(INITIAL_DEALER_LEADS);
  const [promotions, setPromotions] = useState<DealerPromotion[]>(INITIAL_DEALER_PROMOTIONS);
  const [analytics] = useState<DealerAnalytics>(INITIAL_DEALER_ANALYTICS);

  // Active Enterprise Tab
  const [activeTab, setActiveTab] = useState<'overview' | 'inventory' | 'leads' | 'promotions' | 'subscription' | 'team' | 'branding'>('overview');

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Inventory filters & search
  const [inventorySearch, setInventorySearch] = useState<string>('');
  const [inventoryStatusFilter, setInventoryStatusFilter] = useState<string>('All');

  // Modals & Forms
  const [showAddVehicleModal, setShowAddVehicleModal] = useState<boolean>(false);
  const [showAddTeamModal, setShowAddTeamModal] = useState<boolean>(false);
  const [showAddLeadModal, setShowAddLeadModal] = useState<boolean>(false);
  const [showBoostModal, setShowBoostModal] = useState<Vehicle | null>(null);

  // Add Vehicle Form State
  const [newTitle, setNewTitle] = useState('');
  const [newMake, setNewMake] = useState('Toyota');
  const [newModel, setNewModel] = useState('Prado TX');
  const [newYear, setNewYear] = useState<number>(2021);
  const [newPrice, setNewPrice] = useState<number>(6800000);
  const [newMileage, setNewMileage] = useState<number>(42000);
  const [newLocation, setNewLocation] = useState('Mombasa Road, Nairobi');
  const [newCounty, setNewCounty] = useState('Nairobi');
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800');
  const [newEscrow, setNewEscrow] = useState(true);

  // Add Team Member Form State
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<DealerTeamMember['role']>('Senior Sales Agent');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberPhone, setNewMemberPhone] = useState('');

  // Add Lead Form State
  const [newLeadName, setNewLeadName] = useState('');
  const [newLeadPhone, setNewLeadPhone] = useState('');
  const [newLeadEmail, setNewLeadEmail] = useState('');
  const [newLeadVehicleTitle, setNewLeadVehicleTitle] = useState(vehicles[0]?.title || '2021 Toyota Prado');
  const [newLeadSource, setNewLeadSource] = useState<DealerLead['source']>('Marketplace Listing');

  // Private Seller Form State
  const [privateTitle, setPrivateTitle] = useState('');
  const [privatePrice, setPrivatePrice] = useState<string>('');
  const [privatePhone, setPrivatePhone] = useState('');
  const [privateVin, setPrivateVin] = useState('');
  const [privateLocation, setPrivateLocation] = useState('Westlands, Nairobi');
  const [privateEscrowOpt, setPrivateEscrowOpt] = useState(true);
  const [privatePublished, setPrivatePublished] = useState(false);

  // Filtered Inventory for Current Dealer
  const dealerVehicles = useMemo(() => {
    return vehicles.filter(v => v.sellerName.toLowerCase().includes('crown') || v.sellerName.toLowerCase().includes('dealer') || v.sellerType === 'Verified Dealer');
  }, [vehicles]);

  const filteredInventory = useMemo(() => {
    return dealerVehicles.filter(v => {
      if (inventorySearch) {
        const q = inventorySearch.toLowerCase();
        if (!v.title.toLowerCase().includes(q) && !v.make.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [dealerVehicles, inventorySearch]);

  // Handle Add Dealer Stock
  const handleCreateVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice) {
      showToast('Please provide vehicle title and price');
      return;
    }

    const createdVehicle: Vehicle = {
      id: `v-d-${Date.now()}`,
      title: newTitle,
      make: newMake,
      model: newModel,
      year: Number(newYear),
      price: Number(newPrice),
      mileage: Number(newMileage),
      fuelType: 'Diesel',
      transmission: 'Automatic',
      location: newLocation,
      county: newCounty,
      sellerType: 'Verified Dealer',
      sellerName: currentDealer.name,
      sellerRating: currentDealer.rating,
      verified: true,
      inspectionPassed: true,
      escrowEligible: newEscrow,
      financeAvailable: true,
      image: newImage || 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800',
      listingFreshness: 'Just Listed',
      responseTime: '< 10 mins'
    };

    onAddVehicle?.(createdVehicle);
    setShowAddVehicleModal(false);
    showToast(`Added "${newTitle}" to ${currentDealer.name} Showroom Inventory!`);
    
    // reset
    setNewTitle('');
  };

  // Handle Add Team Member
  const handleAddTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName || !newMemberPhone) return;

    const newMember: DealerTeamMember = {
      id: `team-${Date.now()}`,
      dealerId: currentDealer.id,
      name: newMemberName,
      role: newMemberRole,
      email: newMemberEmail || `${newMemberName.toLowerCase().replace(/\s+/g, '.')}@crownmotors.co.ke`,
      phone: newMemberPhone,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      assignedLeadsCount: 0,
      closedDealsCount: 0,
      active: true
    };

    setTeamMembers([...teamMembers, newMember]);
    setShowAddTeamModal(false);
    showToast(`Added ${newMemberName} as ${newMemberRole}`);
    setNewMemberName('');
    setNewMemberPhone('');
  };

  // Handle Add Lead
  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName || !newLeadPhone) return;

    const newLead: DealerLead = {
      id: `lead-${Date.now()}`,
      dealerId: currentDealer.id,
      vehicleTitle: newLeadVehicleTitle,
      customerName: newLeadName,
      customerPhone: newLeadPhone,
      customerEmail: newLeadEmail,
      source: newLeadSource,
      status: 'New Lead',
      assignedToName: teamMembers[0]?.name || 'Samuel Mwaura',
      createdAt: 'Just now',
      lastFollowUp: 'Just created'
    };

    setLeads([newLead, ...leads]);
    setShowAddLeadModal(false);
    showToast(`Registered lead for ${newLeadName}`);
    setNewLeadName('');
    setNewLeadPhone('');
  };

  // Handle Boost Listing
  const handleBoostListing = (vehicle: Vehicle, type: DealerPromotion['type'], cost: number) => {
    const newPromo: DealerPromotion = {
      id: `promo-${Date.now()}`,
      dealerId: currentDealer.id,
      vehicleId: vehicle.id,
      vehicleTitle: vehicle.title,
      type,
      durationDays: 7,
      startDate: '2026-07-29',
      endDate: '2026-08-05',
      costKsh: cost,
      impressionsCount: 120,
      clicksCount: 15,
      status: 'Active'
    };

    setPromotions([newPromo, ...promotions]);
    setShowBoostModal(null);
    showToast(`Activated ${type} boost for "${vehicle.title}"!`);
  };

  // Handle Private Seller Submit
  const handlePrivateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privateTitle || !privatePrice) return;

    const privateVehicle: Vehicle = {
      id: `v-p-${Date.now()}`,
      title: privateTitle,
      make: privateTitle.split(' ')[0] || 'Toyota',
      model: privateTitle.split(' ')[1] || 'Car',
      year: 2020,
      price: Number(privatePrice),
      mileage: 35000,
      fuelType: 'Petrol',
      transmission: 'Automatic',
      location: privateLocation,
      county: 'Nairobi',
      sellerType: 'Private Seller',
      sellerName: 'Individual Owner (Private)',
      sellerRating: 5.0,
      verified: true,
      inspectionPassed: true,
      escrowEligible: privateEscrowOpt,
      financeAvailable: false,
      image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
      listingFreshness: 'Just Listed',
      responseTime: '< 30 mins'
    };

    onAddVehicle?.(privateVehicle);
    setPrivatePublished(true);
    showToast('Your private listing is live with instant escrow protection!');
  };

  // Total floorplan value
  const totalFloorplan = dealerVehicles.reduce((sum, v) => sum + v.price, 0);

  return (
    <div className="space-y-6 relative">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-[#1E3063] text-white px-5 py-3 rounded-2xl shadow-2xl border border-amber-400 flex items-center gap-3 animate-fade-in">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-xs font-extrabold">{toast}</span>
        </div>
      )}

      {/* Account Type Top Switcher Banner */}
      <div className="bg-[#17244B] text-white rounded-3xl p-6 shadow-xl border border-slate-700/60 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <Building2 className="w-80 h-80 text-amber-400" />
        </div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="accent" size="md">
                <Crown className="w-3.5 h-3.5 text-[#17244B]" /> {currentDealer.subscriptionTier} Showroom
              </Badge>
              <Badge variant="verified" size="md">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> KRA & NTSA Audit Passed
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
              KAYAD Business Portal & Inventory Console
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Operating <strong className="text-amber-400">{currentDealer.name}</strong> • Fleet floorplan value: <strong className="text-emerald-400">Ksh {totalFloorplan.toLocaleString()}</strong> ({dealerVehicles.length} vehicles listed).
            </p>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="bg-slate-900/80 p-1.5 rounded-2xl border border-slate-700 flex items-center gap-2 shrink-0">
            <button
              onClick={() => setPortalMode('enterprise')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
                portalMode === 'enterprise'
                  ? 'bg-amber-400 text-[#17244B] shadow-lg'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Enterprise Dealership Platform</span>
            </button>

            <button
              onClick={() => setPortalMode('private')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
                portalMode === 'private'
                  ? 'bg-emerald-500 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Private Individual Seller Workflow</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= MODE 1: ENTERPRISE DEALERSHIP PLATFORM ================= */}
      {portalMode === 'enterprise' && (
        <div className="space-y-6">
          {/* KPI Stat Widgets Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatWidget
              label="30-Day Listing Impressions"
              value={`${(analytics.totalViews30Days / 1000).toFixed(1)}k Views`}
              trend="Top 5% Showroom Rank"
              trendType="positive"
              icon={<Eye className="w-4 h-4 text-blue-500" />}
            />

            <StatWidget
              label="Active Customer Leads"
              value={`${leads.length} Active Leads`}
              trend={`${analytics.conversionRate}% Conversion Rate`}
              trendType="positive"
              icon={<Users className="w-4 h-4 text-amber-500" />}
            />

            <StatWidget
              label="Inventory Turnover"
              value={`${analytics.averageDaysToSell} Days Avg`}
              trend="Top model: Prado & LC"
              trendType="positive"
              icon={<TrendingUp className="w-4 h-4 text-emerald-600" />}
            />

            <StatWidget
              label="Showroom Subscription"
              value={currentDealer.subscriptionTier || 'Gold Enterprise'}
              trend={`Renews ${currentDealer.subscriptionExpiry}`}
              trendType="neutral"
              icon={<Crown className="w-4 h-4 text-amber-400" />}
            />
          </div>

          {/* Navigation Bar Tabs */}
          <div className="bg-white rounded-2xl p-1.5 shadow-card border border-slate-200 flex items-center gap-2 overflow-x-auto">
            {[
              { id: 'overview', label: 'Executive Dashboard', icon: <BarChart3 className="w-4 h-4 text-amber-500" /> },
              { id: 'inventory', label: `Showroom Inventory (${dealerVehicles.length})`, icon: <Car className="w-4 h-4 text-[#1E3063]" /> },
              { id: 'leads', label: `Customer Lead CRM (${leads.length})`, icon: <Users className="w-4 h-4 text-blue-500" /> },
              { id: 'promotions', label: `Ad Boosts & ROI (${promotions.length})`, icon: <Megaphone className="w-4 h-4 text-rose-500" /> },
              { id: 'subscription', label: 'Subscription Tiers', icon: <Crown className="w-4 h-4 text-amber-400" /> },
              { id: 'team', label: `Sales Team (${teamMembers.length})`, icon: <UserCheck className="w-4 h-4 text-emerald-600" /> },
              { id: 'branding', label: 'Showroom Branding', icon: <Sparkles className="w-4 h-4 text-purple-500" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#1E3063] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#1E3063] hover:bg-slate-50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* TAB 1: EXECUTIVE DASHBOARD */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Analytics & Inventory Performance (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <Card className="p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-amber-500" />
                      <h3 className="font-black text-[#1E3063] text-base font-display">
                        Showroom Analytics & Conversion Funnel
                      </h3>
                    </div>
                    <Badge variant="verified" size="sm">
                      Real-Time Telemetry
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                      <p className="text-[10px] text-slate-400 font-extrabold uppercase">30-Day Views</p>
                      <p className="text-xl font-black text-[#1E3063] font-display mt-0.5">48,920</p>
                    </div>
                    <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
                      <p className="text-[10px] text-amber-800 font-extrabold uppercase">Inquiries Generated</p>
                      <p className="text-xl font-black text-amber-950 font-display mt-0.5">142 Leads</p>
                    </div>
                    <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200">
                      <p className="text-[10px] text-emerald-800 font-extrabold uppercase">Escrow Deals Closed</p>
                      <p className="text-xl font-black text-emerald-950 font-display mt-0.5">84 Vehicles</p>
                    </div>
                  </div>

                  {/* Views By County breakdown */}
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-bold text-slate-700">Buyer Traffic Origin by County:</p>
                    <div className="space-y-2">
                      {analytics.viewsByCounty.map((vc) => {
                        const pct = Math.round((vc.views / analytics.totalViews30Days) * 100);
                        return (
                          <div key={vc.county} className="space-y-1 text-xs">
                            <div className="flex justify-between font-bold text-slate-600 text-[11px]">
                              <span>{vc.county} County</span>
                              <span>{vc.views.toLocaleString()} views ({pct}%)</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-amber-400 to-[#1E3063] rounded-full"
                                style={{ width: `${pct * 2}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Card>

                {/* Top Performing Showroom Vehicles */}
                <Card className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-[#1E3063] text-base font-display flex items-center gap-2">
                      <Car className="w-5 h-5 text-emerald-600" /> Top Performing Fleet Stock
                    </h3>
                    <Button variant="outline" size="sm" onClick={() => setActiveTab('inventory')}>
                      View Full Stock
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {dealerVehicles.slice(0, 3).map((v) => (
                      <div key={v.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <LazyImage src={v.image} alt={v.title} wrapperClassName="w-14 h-14 rounded-xl shrink-0" className="w-full h-full object-cover" />
                          <div>
                            <h4 className="font-extrabold text-xs text-[#1E3063]">{v.title}</h4>
                            <p className="text-[11px] text-slate-500">Ksh {v.price.toLocaleString()} • {v.mileage.toLocaleString()} km</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button variant="accent" size="sm" onClick={() => setShowBoostModal(v)}>
                            <Flame className="w-3.5 h-3.5 text-[#17244B]" /> Boost
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Right Column: Active CRM Leads Queue (5 Cols) */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="font-black text-[#1E3063] text-base font-display flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-600" /> Recent Customer Inquiries
                    </h3>
                    <Button variant="primary" size="sm" onClick={() => setShowAddLeadModal(true)}>
                      <PlusCircle className="w-3.5 h-3.5 text-amber-400" /> Add Lead
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {leads.map((l) => (
                      <div key={l.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 hover:border-amber-400 transition-all">
                        <div className="flex items-center justify-between">
                          <Badge variant={l.status === 'Deposit Paid' ? 'success' : 'escrow'} size="sm">
                            {l.status}
                          </Badge>
                          <span className="text-[10px] text-slate-400 font-bold">{l.createdAt}</span>
                        </div>

                        <div>
                          <p className="font-black text-xs text-[#1E3063]">{l.customerName}</p>
                          <p className="text-[11px] text-slate-600 font-medium">{l.vehicleTitle}</p>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/80">
                          <span>Phone: <strong className="text-slate-800">{l.customerPhone}</strong></span>
                          <span>Agent: <strong className="text-slate-800">{l.assignedToName}</strong></span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* TAB 2: INVENTORY MANAGEMENT */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="w-full md:w-80">
                  <Input
                    placeholder="Search showroom stock (Prado, Land Cruiser, Mercedes)..."
                    value={inventorySearch}
                    onChange={(e) => setInventorySearch(e.target.value)}
                    icon={<Search className="w-4 h-4" />}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="accent" size="md" onClick={() => setShowAddVehicleModal(true)}>
                    <PlusCircle className="w-4 h-4 text-[#17244B]" />
                    <span>Add New Vehicle to Showroom</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredInventory.map((v) => (
                  <Card key={v.id} className="p-4 space-y-3 hover:border-amber-400 transition-all shadow-card flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="relative">
                        <LazyImage src={v.image} alt={v.title} wrapperClassName="w-full h-44 rounded-xl" className="w-full h-full object-cover" />
                        <div className="absolute top-2 left-2 flex gap-1">
                          <Badge variant="verified" size="sm">
                            Showroom Stock
                          </Badge>
                          {v.escrowEligible && (
                            <Badge variant="escrow" size="sm">
                              Escrow Ready
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-extrabold text-[#1E3063] text-sm font-display">{v.title}</h4>
                        <p className="text-lg font-black text-amber-600 font-display mt-0.5">Ksh {v.price.toLocaleString()}</p>
                        <p className="text-[11px] text-slate-500 mt-1">{v.location} • {v.mileage.toLocaleString()} km</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <Button variant="outline" size="sm" onClick={() => onQuickViewVehicle?.(v)}>
                        <Eye className="w-3.5 h-3.5 text-slate-600" /> Preview
                      </Button>
                      <Button variant="accent" size="sm" onClick={() => setShowBoostModal(v)}>
                        <Flame className="w-3.5 h-3.5 text-[#17244B]" /> Boost Placement
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOMER LEAD CRM */}
          {activeTab === 'leads' && (
            <Card className="overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-slate-200 py-4 flex flex-row items-center justify-between">
                <CardTitle className="text-base text-[#1E3063] flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" /> Customer Lead Pipeline & Inquiries
                </CardTitle>
                <Button variant="primary" size="sm" onClick={() => setShowAddLeadModal(true)}>
                  <PlusCircle className="w-3.5 h-3.5 text-amber-400" /> Add Lead
                </Button>
              </CardHeader>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer Name</TableHead>
                    <TableHead>Vehicle Interested</TableHead>
                    <TableHead>Contact Phone</TableHead>
                    <TableHead>Channel Source</TableHead>
                    <TableHead>Pipeline Status</TableHead>
                    <TableHead>Assigned Sales Rep</TableHead>
                    <TableHead>Offer Price</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((l) => (
                    <TableRow key={l.id} className="hover:bg-slate-50">
                      <TableCell className="font-extrabold text-xs text-[#1E3063]">{l.customerName}</TableCell>
                      <TableCell className="text-xs text-slate-700 font-medium">{l.vehicleTitle}</TableCell>
                      <TableCell className="font-mono text-xs text-slate-800">{l.customerPhone}</TableCell>
                      <TableCell><Badge variant="neutral" size="sm">{l.source}</Badge></TableCell>
                      <TableCell>
                        <Badge variant={l.status === 'Deposit Paid' ? 'success' : 'escrow'} size="sm">
                          {l.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs font-bold text-slate-800">{l.assignedToName}</TableCell>
                      <TableCell className="font-black text-xs text-emerald-700">
                        {l.offeredPrice ? `Ksh ${l.offeredPrice.toLocaleString()}` : '-'}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setLeads(prev => prev.map(item => item.id === l.id ? { ...item, status: 'Deposit Paid' } : item));
                            showToast(`Updated ${l.customerName} status to Deposit Paid!`);
                          }}
                        >
                          Advance Status
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}

          {/* TAB 4: AD BOOSTS & PROMOTIONS */}
          {activeTab === 'promotions' && (
            <div className="space-y-6">
              <Card className="p-5 bg-gradient-to-r from-[#1E3063] to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <Badge variant="accent" size="sm">
                    <Megaphone className="w-3.5 h-3.5 text-[#17244B]" /> Featured Showroom Advertising
                  </Badge>
                  <h3 className="text-xl font-black font-display">Promote Your Showroom Stock Across Kenya</h3>
                  <p className="text-xs text-slate-300">
                    Boost listing visibility up to 8x with top-of-search placement, homepage banner spots, and targeted buyer alerts.
                  </p>
                </div>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {promotions.map((p) => (
                  <Card key={p.id} className="p-5 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <Badge variant="accent" size="sm">{p.type}</Badge>
                        <h4 className="font-extrabold text-sm text-[#1E3063] mt-1">{p.vehicleTitle}</h4>
                      </div>
                      <Badge variant="success" size="sm">{p.status}</Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl text-xs">
                      <div>
                        <span className="text-slate-400 font-bold">Impressions:</span>
                        <p className="font-black text-base text-[#1E3063]">{p.impressionsCount.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-slate-400 font-bold">Clicks Delivered:</span>
                        <p className="font-black text-base text-amber-600">{p.clicksCount.toLocaleString()}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SUBSCRIPTION TIERS */}
          {activeTab === 'subscription' && (
            <div className="space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <Badge variant="verified" size="md">
                  <Crown className="w-4 h-4 text-amber-500" /> Showroom Subscription Plans
                </Badge>
                <h3 className="text-2xl font-black text-[#1E3063] font-display">
                  Scale Your Dealership Fleet with KAYAD Enterprise
                </h3>
                <p className="text-xs text-slate-600">
                  Select a plan tailored to your inventory volume. Gold Enterprise tier includes priority search ranking, unlimited listings, and dedicated M-Pesa Escrow integration.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    tier: 'Bronze',
                    price: 'Ksh 15,000 / mo',
                    limit: 'Up to 10 Listings',
                    features: ['Standard search placement', 'M-Pesa Escrow Vault access', 'Basic analytics dashboard', '2 Staff logins']
                  },
                  {
                    tier: 'Silver',
                    price: 'Ksh 35,000 / mo',
                    limit: 'Up to 35 Listings',
                    features: ['Priority search placement', '5 Featured boost slots', 'Customer CRM pipeline', 'NTSA TIMS logbook verification badge', '5 Staff logins']
                  },
                  {
                    tier: 'Gold Enterprise',
                    price: 'Ksh 65,000 / mo',
                    limit: 'Unlimited Listings',
                    isCurrent: true,
                    features: ['Top-of-search guaranteed placement', '15 Featured boost slots', 'Dedicated Account Manager', 'Custom domain & showroom branding', 'Unlimited staff logins', 'API inventory sync']
                  }
                ].map((plan) => (
                  <Card key={plan.tier} className={`p-6 flex flex-col justify-between space-y-5 ${plan.isCurrent ? 'ring-2 ring-amber-400 bg-amber-50/20' : ''}`}>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-black text-lg text-[#1E3063] font-display">{plan.tier}</span>
                        {plan.isCurrent && <Badge variant="accent" size="sm">Active Plan</Badge>}
                      </div>
                      <p className="text-2xl font-black text-amber-600 font-display">{plan.price}</p>
                      <p className="text-xs font-extrabold text-slate-700">{plan.limit}</p>

                      <div className="space-y-1.5 pt-3 border-t border-slate-200 text-xs">
                        {plan.features.map((f, i) => (
                          <p key={i} className="flex items-center gap-1.5 text-slate-600">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>{f}</span>
                          </p>
                        ))}
                      </div>
                    </div>

                    <Button
                      variant={plan.isCurrent ? 'outline' : 'accent'}
                      size="md"
                      fullWidth
                      onClick={() => showToast(`Selected ${plan.tier} subscription plan upgrade!`)}
                    >
                      {plan.isCurrent ? 'Current Active Tier' : `Upgrade to ${plan.tier}`}
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: TEAM MANAGEMENT */}
          {activeTab === 'team' && (
            <Card className="overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-slate-200 py-4 flex flex-row items-center justify-between">
                <CardTitle className="text-base text-[#1E3063] flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-600" /> Sales Representatives & Team Roster
                </CardTitle>
                <Button variant="primary" size="sm" onClick={() => setShowAddTeamModal(true)}>
                  <PlusCircle className="w-3.5 h-3.5 text-amber-400" /> Add Team Member
                </Button>
              </CardHeader>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Staff Name</TableHead>
                    <TableHead>Designated Role</TableHead>
                    <TableHead>Email Contact</TableHead>
                    <TableHead>Phone Number</TableHead>
                    <TableHead>Assigned Leads</TableHead>
                    <TableHead>Closed Deals</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teamMembers.map((m) => (
                    <TableRow key={m.id} className="hover:bg-slate-50">
                      <TableCell className="font-extrabold text-xs text-[#1E3063] flex items-center gap-2">
                        <img src={m.avatar} alt={m.name} className="w-7 h-7 rounded-full object-cover" />
                        {m.name}
                      </TableCell>
                      <TableCell className="text-xs font-bold text-slate-700">{m.role}</TableCell>
                      <TableCell className="text-xs text-slate-600">{m.email}</TableCell>
                      <TableCell className="font-mono text-xs text-slate-800">{m.phone}</TableCell>
                      <TableCell className="font-bold text-xs text-blue-700">{m.assignedLeadsCount} Leads</TableCell>
                      <TableCell className="font-black text-xs text-emerald-700">{m.closedDealsCount} Closed</TableCell>
                      <TableCell>
                        <Badge variant="success" size="sm">Active</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}

          {/* TAB 7: SHOWROOM BRANDING */}
          {activeTab === 'branding' && (
            <Card className="p-6 max-w-2xl mx-auto space-y-4">
              <div className="space-y-1">
                <Badge variant="verified" size="sm">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Custom Showroom Identity
                </Badge>
                <h3 className="text-xl font-black text-[#1E3063] font-display">Manage Showroom Branding</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Dealership Name</label>
                  <Input value={currentDealer.name} onChange={(e) => setCurrentDealer({ ...currentDealer, name: e.target.value })} />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Showroom Address / Yard Location</label>
                  <Input value={currentDealer.address} onChange={(e) => setCurrentDealer({ ...currentDealer, address: e.target.value })} />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">KRA Tax PIN</label>
                  <Input value={currentDealer.kraPin} onChange={(e) => setCurrentDealer({ ...currentDealer, kraPin: e.target.value })} />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Dealership Bio & Description</label>
                  <textarea
                    rows={3}
                    value={currentDealer.description}
                    onChange={(e) => setCurrentDealer({ ...currentDealer, description: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 font-medium text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                <Button variant="accent" size="md" onClick={() => showToast('Saved Showroom Branding Settings!')}>
                  Save Showroom Profile
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* ================= MODE 2: PRIVATE INDIVIDUAL SELLER WORKFLOW ================= */}
      {portalMode === 'private' && (
        <Card className="p-6 max-w-3xl mx-auto space-y-6">
          <div className="border-b border-slate-200 pb-4 space-y-2">
            <Badge variant="neutral" size="md">
              <UserCheck className="w-4 h-4 text-emerald-600" /> Individual Private Car Sales Workflow
            </Badge>
            <h3 className="text-2xl font-black text-[#1E3063] font-display">
              Sell Your Personal Car Directly on KAYAD
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Simplified, zero-hassle listing workflow optimized for private individuals. Your car is instantly protected with optional M-Pesa Escrow Vault so buyers can deposit with confidence.
            </p>
          </div>

          {privatePublished ? (
            <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-xl font-bold text-emerald-950">Your Personal Vehicle is Live!</h4>
              <p className="text-xs text-emerald-800">
                Buyers can now discover your vehicle on the KAYAD Marketplace. Any offers or test drive requests will be sent directly to your phone.
              </p>
              <Button variant="outline" size="md" onClick={() => setPrivatePublished(false)}>
                Sell Another Vehicle
              </Button>
            </div>
          ) : (
            <form onSubmit={handlePrivateSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Vehicle Title & Specification</label>
                <Input
                  placeholder="e.g. 2019 Subaru Forester 2.0i-L EyeSight"
                  value={privateTitle}
                  onChange={(e) => setPrivateTitle(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Asking Price (Ksh)</label>
                  <Input
                    type="number"
                    placeholder="e.g. 3200000"
                    value={privatePrice}
                    onChange={(e) => setPrivatePrice(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Your Contact Phone / M-PESA</label>
                  <Input
                    placeholder="e.g. +254 712 345 678"
                    value={privatePhone}
                    onChange={(e) => setPrivatePhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Logbook VIN Number (Optional Verification)</label>
                  <Input
                    placeholder="e.g. KRA-TIMS-981273"
                    value={privateVin}
                    onChange={(e) => setPrivateVin(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Car Location</label>
                  <Input
                    placeholder="e.g. Westlands, Nairobi"
                    value={privateLocation}
                    onChange={(e) => setPrivateLocation(e.target.value)}
                  />
                </div>
              </div>

              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="font-bold text-[#1E3063] flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-amber-500" /> Enable M-Pesa Escrow Protection
                  </p>
                  <p className="text-[11px] text-slate-600">Allow buyers to deposit funds securely into KAYAD Vault before ownership transfer.</p>
                </div>
                <input
                  type="checkbox"
                  checked={privateEscrowOpt}
                  onChange={(e) => setPrivateEscrowOpt(e.target.checked)}
                  className="w-5 h-5 accent-amber-500 cursor-pointer"
                />
              </div>

              <Button type="submit" variant="accent" size="lg" fullWidth>
                <CheckCircle2 className="w-4 h-4 text-[#17244B]" />
                <span>Publish Personal Vehicle Listing</span>
              </Button>
            </form>
          )}
        </Card>
      )}

      {/* MODAL 1: ADD NEW SHOWROOM VEHICLE */}
      {showAddVehicleModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <Card className="max-w-xl w-full p-6 space-y-4 bg-white relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowAddVehicleModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-[#1E3063] font-display">Add Vehicle to {currentDealer.name} Showroom</h3>

            <form onSubmit={handleCreateVehicle} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Vehicle Title</label>
                <Input placeholder="e.g. 2022 Toyota Land Cruiser Prado TX-L 2.8L" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Price (Ksh)</label>
                  <Input type="number" value={newPrice} onChange={(e) => setNewPrice(Number(e.target.value))} required />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Mileage (Km)</label>
                  <Input type="number" value={newMileage} onChange={(e) => setNewMileage(Number(e.target.value))} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Location Yard</label>
                  <Input value={newLocation} onChange={(e) => setNewLocation(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">County</label>
                  <Input value={newCounty} onChange={(e) => setNewCounty(e.target.value)} />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Photo URL</label>
                <Input value={newImage} onChange={(e) => setNewImage(e.target.value)} />
              </div>

              <Button type="submit" variant="accent" size="md" fullWidth>
                Save & Publish to Showroom Stock
              </Button>
            </form>
          </Card>
        </div>
      )}

      {/* MODAL 2: BOOST PLACEMENT */}
      {showBoostModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <Card className="max-w-md w-full p-6 space-y-4 bg-white relative">
            <button onClick={() => setShowBoostModal(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>

            <Badge variant="accent" size="sm">
              <Flame className="w-3.5 h-3.5 text-[#17244B]" /> Boost Placement
            </Badge>
            <h3 className="text-lg font-black text-[#1E3063] font-display">{showBoostModal.title}</h3>

            <div className="space-y-2 text-xs">
              {[
                { type: 'Top of Search Boost', price: 5000, desc: 'Guaranteed #1 spot in marketplace search for 7 days' },
                { type: 'Featured Showroom Badge', price: 8500, desc: 'Highlighted with gold badge & homepage placement for 14 days' }
              ].map((b) => (
                <button
                  key={b.type}
                  onClick={() => handleBoostListing(showBoostModal, b.type as any, b.price)}
                  className="w-full p-3 rounded-xl border border-slate-200 hover:border-amber-400 text-left flex justify-between items-center cursor-pointer transition-all bg-slate-50 hover:bg-amber-50"
                >
                  <div>
                    <p className="font-bold text-[#1E3063] text-xs">{b.type}</p>
                    <p className="text-[10px] text-slate-500">{b.desc}</p>
                  </div>
                  <span className="font-black text-amber-600 text-xs shrink-0 ml-2">Ksh {b.price.toLocaleString()}</span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* MODAL 3: ADD TEAM MEMBER */}
      {showAddTeamModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <Card className="max-w-md w-full p-6 space-y-4 bg-white relative">
            <button onClick={() => setShowAddTeamModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-black text-[#1E3063] font-display">Add Sales Staff Member</h3>

            <form onSubmit={handleAddTeamMember} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Full Name</label>
                <Input value={newMemberName} onChange={(e) => setNewMemberName(e.target.value)} required />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Role</label>
                <select
                  value={newMemberRole}
                  onChange={(e) => setNewMemberRole(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-white font-bold text-xs"
                >
                  <option value="Sales Manager">Sales Manager</option>
                  <option value="Senior Sales Agent">Senior Sales Agent</option>
                  <option value="Inventory Specialist">Inventory Specialist</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Phone</label>
                <Input value={newMemberPhone} onChange={(e) => setNewMemberPhone(e.target.value)} required />
              </div>

              <Button type="submit" variant="accent" size="md" fullWidth>
                Add Staff Member
              </Button>
            </form>
          </Card>
        </div>
      )}

      {/* MODAL 4: ADD LEAD */}
      {showAddLeadModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <Card className="max-w-md w-full p-6 space-y-4 bg-white relative">
            <button onClick={() => setShowAddLeadModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-black text-[#1E3063] font-display">Register Customer Lead</h3>

            <form onSubmit={handleAddLead} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Customer Name</label>
                <Input value={newLeadName} onChange={(e) => setNewLeadName(e.target.value)} required />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Phone Number</label>
                <Input value={newLeadPhone} onChange={(e) => setNewLeadPhone(e.target.value)} required />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Vehicle Interested</label>
                <Input value={newLeadVehicleTitle} onChange={(e) => setNewLeadVehicleTitle(e.target.value)} />
              </div>

              <Button type="submit" variant="accent" size="md" fullWidth>
                Register Lead
              </Button>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DealerBusinessView;
