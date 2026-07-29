import React, { useState, useMemo } from 'react';
import { Vehicle, EscrowTransaction, DealerTeamMember } from '../types';
import { INITIAL_DEALER_TEAM } from '../data/mockDealersData';
import { 
  LayoutDashboard, 
  Heart, 
  Lock, 
  Bell, 
  Gavel, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  TrendingDown, 
  Eye, 
  Sparkles,
  Zap,
  Building2,
  FileText,
  Users,
  UserCheck,
  UserPlus,
  Trash2,
  Edit3,
  Phone,
  Mail,
  PlusCircle,
  X,
  Search,
  Filter,
  Shield,
  Briefcase,
  Check
} from 'lucide-react';
import { 
  PageHeader, 
  StatWidget, 
  Card, 
  CardHeader, 
  CardTitle, 
  Badge, 
  Button, 
  LazyImage,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Input,
  Select,
  Modal
} from '../components/ui';

interface DashboardViewProps {
  savedVehicles: string[];
  vehicles: Vehicle[];
  deals: EscrowTransaction[];
  onNavigate: (nav: string) => void;
  onQuickViewVehicle?: (vehicle: Vehicle) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  savedVehicles,
  vehicles,
  deals,
  onNavigate,
  onQuickViewVehicle
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'saved' | 'escrow' | 'team'>('overview');

  // Dealer Team Management State
  const [teamMembers, setTeamMembers] = useState<DealerTeamMember[]>(INITIAL_DEALER_TEAM);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  
  // Modals & Form State
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [showEditModal, setShowEditModal] = useState<DealerTeamMember | null>(null);

  // New Member Form
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<DealerTeamMember['role']>('Senior Sales Agent');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberPhone, setNewMemberPhone] = useState('');
  const [newMemberAvatar, setNewMemberAvatar] = useState('');

  // Edit Member Role Form
  const [editRole, setEditRole] = useState<DealerTeamMember['role']>('Senior Sales Agent');

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const savedItems = vehicles.filter((v) => savedVehicles.includes(v.id));

  // Quick total saved value calculation
  const totalSavedValue = savedItems.reduce((acc, curr) => acc + curr.price, 0);

  // Filtered team members
  const filteredTeam = useMemo(() => {
    return teamMembers.filter((m) => {
      if (roleFilter !== 'All' && m.role !== roleFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          m.name.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q) ||
          m.phone.includes(q) ||
          m.role.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [teamMembers, roleFilter, searchQuery]);

  // Handle Add Member
  const handleAddTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName || !newMemberPhone) {
      showToast('Please enter member name and phone number.');
      return;
    }

    const newMember: DealerTeamMember = {
      id: `team-${Date.now()}`,
      dealerId: 'dealer-1',
      name: newMemberName,
      role: newMemberRole,
      email: newMemberEmail || `${newMemberName.toLowerCase().replace(/\s+/g, '.')}@crownmotors.co.ke`,
      phone: newMemberPhone,
      avatar: newMemberAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      assignedLeadsCount: 0,
      closedDealsCount: 0,
      active: true
    };

    setTeamMembers((prev) => [...prev, newMember]);
    setShowAddModal(false);
    setNewMemberName('');
    setNewMemberPhone('');
    setNewMemberEmail('');
    setNewMemberAvatar('');
    showToast(`Added ${newMemberName} to team roster as ${newMemberRole}!`);
  };

  // Handle Remove Member
  const handleRemoveMember = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to remove ${name} from your dealership team?`)) {
      setTeamMembers((prev) => prev.filter((m) => m.id !== id));
      showToast(`Removed ${name} from team roster.`);
    }
  };

  // Handle Toggle Active/Inactive
  const handleToggleActive = (id: string) => {
    setTeamMembers((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          const nextActive = !m.active;
          showToast(`${m.name} login status set to ${nextActive ? 'Active' : 'Suspended'}.`);
          return { ...m, active: nextActive };
        }
        return m;
      })
    );
  };

  // Handle Save Edited Role
  const handleSaveEditRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showEditModal) return;

    setTeamMembers((prev) =>
      prev.map((m) => (m.id === showEditModal.id ? { ...m, role: editRole } : m))
    );
    showToast(`Updated ${showEditModal.name}'s role to ${editRole}!`);
    setShowEditModal(null);
  };

  // Role Badge Helper
  const getRoleBadgeVariant = (role: DealerTeamMember['role']) => {
    switch (role) {
      case 'Owner / Principal':
        return 'accent';
      case 'Sales Manager':
        return 'verified';
      case 'Senior Sales Agent':
        return 'success';
      case 'Inventory Specialist':
        return 'escrow';
      default:
        return 'neutral';
    }
  };

  return (
    <div className="space-y-6 relative">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-[#1E3063] text-white px-5 py-3 rounded-2xl shadow-2xl border border-amber-400 flex items-center gap-3 animate-fade-in">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-xs font-extrabold">{toast}</span>
        </div>
      )}

      {/* Enterprise Command Header */}
      <PageHeader
        badgeIcon={<LayoutDashboard className="w-4 h-4 text-amber-500" />}
        badgeText="Account Command Center"
        title="Buyer & Dealer Activity Console"
        description="Monitor active escrow vault deposits, price drop intelligence, saved vehicle inventory, and dealer team management."
        rightElement={
          <div className="flex items-center gap-2">
            <Badge variant="success" size="md">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              Enterprise Account Verified
            </Badge>
          </div>
        }
      />

      {/* Primary KPI Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatWidget
          label="Saved Watchlist Vehicles"
          value={savedVehicles.length}
          trend={`Ksh ${totalSavedValue.toLocaleString()} Total Value`}
          trendType="neutral"
          icon={<Heart className="w-4 h-4 text-rose-500" />}
        />

        <StatWidget
          label="Escrow Vault Protected Deals"
          value={deals.length}
          trend="100% Funds Secured in Vault"
          trendType="positive"
          icon={<Lock className="w-4 h-4 text-amber-500" />}
        />

        <StatWidget
          label="Dealer Staff Roster"
          value={`${teamMembers.length} Members`}
          trend={`${teamMembers.filter(m => m.active).length} Active Logins`}
          trendType="positive"
          icon={<UserCheck className="w-4 h-4 text-emerald-600" />}
        />

        <StatWidget
          label="Live Auction Bids"
          value="1 Lead Bid"
          trend="Closes in 3h 15m"
          trendType="neutral"
          icon={<Gavel className="w-4 h-4 text-[#1E3063]" />}
        />
      </div>

      {/* Command Navigation Tabs */}
      <div className="border-b border-slate-200 flex items-center justify-between gap-2 overflow-x-auto pb-1 scrollbar-none">
        <div className="flex items-center gap-2">
          {[
            { id: 'overview', label: 'Command Overview', icon: <Zap className="w-4 h-4 text-amber-500" /> },
            { id: 'saved', label: `Saved Watchlist (${savedItems.length})`, icon: <Heart className="w-4 h-4 text-rose-500" /> },
            { id: 'escrow', label: `Escrow Vault Deals (${deals.length})`, icon: <Lock className="w-4 h-4 text-[#1E3063]" /> },
            { id: 'team', label: `Team Management (${teamMembers.length})`, icon: <Users className="w-4 h-4 text-emerald-600" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#1E3063] text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Action Bar Shortcuts */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('financing')}
          >
            Loan Pre-Approval
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate('marketplace')}
          >
            <span>Browse Marketplace</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
          </Button>
        </div>
      </div>

      {/* TAB 1: Command Overview Split Console */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Active Escrow Vault Pipeline (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-amber-500" />
                  <h3 className="font-extrabold text-[#1E3063] text-base font-display">Active Escrow Vault Deals</h3>
                </div>
                <button 
                  onClick={() => onNavigate('escrow')}
                  className="text-xs font-bold text-amber-600 hover:underline flex items-center gap-1"
                >
                  Manage All Vault Deals <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {deals.length === 0 ? (
                <div className="p-6 text-center bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500 space-y-2">
                  <p className="font-bold">No active escrow transactions at the moment.</p>
                  <p>Start a secure deal directly from any vehicle details page.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {deals.map((deal) => (
                    <div key={deal.id} className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-3 text-xs">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-mono text-[10px] text-slate-400 font-bold uppercase">{deal.id}</span>
                          <h4 className="font-extrabold text-[#1E3063] text-sm">{deal.vehicleTitle}</h4>
                        </div>
                        <Badge variant="success" size="md">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          {deal.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-2 p-2.5 bg-white rounded-xl border border-slate-200">
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Protected Vault Amount</p>
                          <p className="font-extrabold text-[#1E3063] text-sm">Ksh {deal.amount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Parties Involved</p>
                          <p className="font-bold text-slate-700 truncate">{deal.buyerName} ↔ {deal.sellerName}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] pt-1">
                        <span className="text-slate-500 font-semibold flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                          Inspection & Logbook Verified
                        </span>
                        <Button 
                          variant="secondary" 
                          size="sm"
                          onClick={() => onNavigate('escrow')}
                        >
                          View Vault Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Auction Bids & Alerts Activity */}
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                  <Gavel className="w-4 h-4 text-[#1E3063]" />
                  <h3 className="font-extrabold text-[#1E3063] text-sm font-display">Live Auction Bid Status</h3>
                </div>
                <button onClick={() => onNavigate('auctions')} className="text-xs font-bold text-amber-600 hover:underline">
                  View Auction Hall
                </button>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between text-xs">
                <div>
                  <p className="font-extrabold text-[#17244B]">2022 Toyota RAV4 Hybrid (Auction ID: #AUC-209)</p>
                  <p className="text-[11px] text-slate-600 font-medium">Your Lead Bid: <strong>Ksh 3,950,000</strong> (Highest Bidder)</p>
                </div>
                <Badge variant="warning" size="md">
                  <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" /> 3h 15m left
                </Badge>
              </div>
            </Card>
          </div>

          {/* Saved Watchlist & Price Intelligence (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-rose-500" />
                  <h3 className="font-extrabold text-[#1E3063] text-base font-display">Watchlist & Price Drops</h3>
                </div>
                <button onClick={() => onNavigate('marketplace')} className="text-xs font-bold text-amber-600 hover:underline">
                  Browse Market
                </button>
              </div>

              {savedItems.length === 0 ? (
                <p className="text-xs text-slate-500 italic py-4 text-center">No saved vehicles in your watchlist.</p>
              ) : (
                <div className="space-y-3">
                  {savedItems.map((v) => (
                    <div 
                      key={v.id} 
                      onClick={() => onQuickViewVehicle?.(v)}
                      className="p-3 bg-slate-50 hover:bg-amber-50/80 transition-all cursor-pointer rounded-xl border border-slate-200 flex items-center justify-between gap-3 text-xs group"
                    >
                      <div className="flex items-center gap-3">
                        <LazyImage src={v.image} alt={v.title} wrapperClassName="w-16 h-12 rounded-xl border border-slate-200 shrink-0" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        <div>
                          <h4 className="font-extrabold text-[#1E3063] line-clamp-1 group-hover:text-amber-700">{v.title}</h4>
                          <p className="font-extrabold text-[#1E3063]">Ksh {v.price.toLocaleString()}</p>
                          <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                            <TrendingDown className="w-3 h-3" /> {v.listingFreshness}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickViewVehicle?.(v);
                        }}
                      >
                        <Eye className="w-3.5 h-3.5 text-amber-400" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Quick Action Banner */}
            <div className="bg-gradient-to-br from-[#1E3063] to-[#17244B] text-white p-5 rounded-2xl shadow-md space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-extrabold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" /> Need Vehicle Financing?
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Get pre-approved up to 80% financing from NCBA, Equity & KCB Bank in under 24 hours.
              </p>
              <Button
                variant="accent"
                size="md"
                fullWidth
                onClick={() => onNavigate('financing')}
              >
                <span>Check Loan Pre-Approval</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: Full Saved Watchlist Grid */}
      {activeTab === 'saved' && (
        <div className="space-y-4 animate-fade-in">
          {savedItems.length === 0 ? (
            <Card className="p-8 text-center space-y-3">
              <Heart className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-bold text-slate-700">Your watchlist is currently empty</p>
              <p className="text-xs text-slate-500">Save vehicles while browsing the marketplace to track price drop alerts and comparisons.</p>
              <Button variant="primary" size="sm" onClick={() => onNavigate('marketplace')}>
                Explore Marketplace
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedItems.map((v) => (
                <div key={v.id} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3 hover:border-amber-400 transition-all shadow-sm">
                  <div className="h-40 rounded-xl overflow-hidden bg-slate-900 relative">
                    <img src={v.image} alt={v.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-md">
                      {v.sellerType}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-[#1E3063] text-sm">{v.title}</h4>
                    <p className="text-base font-black text-[#1E3063]">Ksh {v.price.toLocaleString()}</p>
                    <p className="text-xs text-slate-500 font-medium">{v.year} • {v.mileage.toLocaleString()} km • {v.county}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex gap-2">
                    <Button variant="primary" size="sm" fullWidth onClick={() => onNavigate('marketplace')}>
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Escrow Deals List */}
      {activeTab === 'escrow' && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="font-extrabold text-[#1E3063] text-base font-display flex items-center gap-2">
                <Lock className="w-5 h-5 text-amber-500" />
                All Protected Vault Transactions
              </h3>
              <Button variant="secondary" size="sm" onClick={() => onNavigate('escrow')}>
                Full Escrow Command Portal
              </Button>
            </div>

            <div className="space-y-3">
              {deals.map((d) => (
                <div key={d.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] text-slate-400 font-bold uppercase">{d.id}</span>
                    <h4 className="font-extrabold text-[#1E3063] text-sm">{d.vehicleTitle}</h4>
                    <p className="text-slate-600 font-medium">{d.buyerName} ↔ {d.sellerName}</p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Vault Amount</p>
                      <p className="font-black text-[#1E3063] text-base">Ksh {d.amount.toLocaleString()}</p>
                    </div>

                    <Badge variant="success" size="md">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      {d.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 4: DEALER TEAM MANAGEMENT INTERFACE */}
      {activeTab === 'team' && (
        <div className="space-y-6 animate-fade-in">
          {/* Header Card */}
          <Card className="p-6 bg-gradient-to-r from-[#1E3063] to-slate-900 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="accent" size="sm">
                  <Shield className="w-3.5 h-3.5 text-[#17244B]" /> Dealership Staff Portal
                </Badge>
                <Badge variant="verified" size="sm">
                  Gold Enterprise Permissions
                </Badge>
              </div>
              <h3 className="text-2xl font-black font-display text-white">
                Team Roster & Staff Access Control
              </h3>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                As the dealership account owner, add staff members, assign roles, manage lead distribution, and toggle active portal access.
              </p>
            </div>

            <Button
              variant="accent"
              size="lg"
              onClick={() => setShowAddModal(true)}
              className="shrink-0"
            >
              <UserPlus className="w-4 h-4 text-[#17244B]" />
              <span>Add Staff Member</span>
            </Button>
          </Card>

          {/* Search, Filters, and Controls */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="w-full sm:w-80">
              <Input
                placeholder="Search staff by name, email, or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="w-4 h-4" />}
              />
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="text-xs font-bold text-slate-500 whitespace-nowrap flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-slate-400" /> Filter Role:
              </span>
              <Select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                options={[
                  { value: 'All', label: 'All Roles' },
                  { value: 'Owner / Principal', label: 'Owner / Principal' },
                  { value: 'Sales Manager', label: 'Sales Manager' },
                  { value: 'Senior Sales Agent', label: 'Senior Sales Agent' },
                  { value: 'Inventory Specialist', label: 'Inventory Specialist' }
                ]}
              />
            </div>
          </div>

          {/* Team Table */}
          <Card className="overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-200 py-4 flex items-center justify-between">
              <CardTitle className="text-base text-[#1E3063] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#1E3063]" /> Staff Directory ({filteredTeam.length})
              </CardTitle>
            </CardHeader>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff Member</TableHead>
                  <TableHead>Designated Role</TableHead>
                  <TableHead>Contact Information</TableHead>
                  <TableHead>Assigned Leads</TableHead>
                  <TableHead>Closed Deals</TableHead>
                  <TableHead>Access Status</TableHead>
                  <TableHead className="text-right">Manage Staff</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTeam.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                      No team members found matching search query or role filter.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTeam.map((m) => (
                    <TableRow key={m.id} className="hover:bg-slate-50">
                      <TableCell className="font-extrabold text-xs text-[#1E3063]">
                        <div className="flex items-center gap-3">
                          <img src={m.avatar} alt={m.name} className="w-9 h-9 rounded-full object-cover border border-slate-200" />
                          <div>
                            <p className="font-black text-xs text-[#1E3063]">{m.name}</p>
                            <span className="text-[10px] text-slate-400 font-bold uppercase">{m.id}</span>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant={getRoleBadgeVariant(m.role)} size="sm">
                          <Briefcase className="w-3 h-3" /> {m.role}
                        </Badge>
                      </TableCell>

                      <TableCell className="space-y-0.5 text-xs">
                        <p className="text-slate-700 font-medium flex items-center gap-1">
                          <Mail className="w-3 h-3 text-slate-400" /> {m.email}
                        </p>
                        <p className="font-mono text-slate-800 font-semibold flex items-center gap-1 text-[11px]">
                          <Phone className="w-3 h-3 text-slate-400" /> {m.phone}
                        </p>
                      </TableCell>

                      <TableCell className="font-bold text-xs text-blue-700">
                        {m.assignedLeadsCount} Leads
                      </TableCell>

                      <TableCell className="font-black text-xs text-emerald-700">
                        {m.closedDealsCount} Vehicles
                      </TableCell>

                      <TableCell>
                        <button
                          onClick={() => handleToggleActive(m.id)}
                          className="cursor-pointer"
                        >
                          <Badge variant={m.active ? 'success' : 'danger'} size="sm">
                            {m.active ? 'Active' : 'Suspended'}
                          </Badge>
                        </button>
                      </TableCell>

                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setShowEditModal(m);
                              setEditRole(m.role);
                            }}
                          >
                            <Edit3 className="w-3.5 h-3.5 text-blue-600" /> Reassign Role
                          </Button>

                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleRemoveMember(m.id, m.name)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Card>
        </div>
      )}

      {/* MODAL 1: ADD STAFF MEMBER */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title={
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-amber-500" />
            <span>Add Staff Member to Dealership</span>
          </div>
        }
      >
        <form onSubmit={handleAddTeamMember} className="space-y-4 text-xs">
          <div className="space-y-1">
            <Input
              label="Staff Member Full Name"
              placeholder="e.g. Samuel Mwaura or Mercy Wambui"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1">
            <Select
              label="Assigned Business Role"
              value={newMemberRole}
              onChange={(e) => setNewMemberRole(e.target.value as DealerTeamMember['role'])}
              options={[
                { value: 'Sales Manager', label: 'Sales Manager (Full Lead & Escrow Rights)' },
                { value: 'Senior Sales Agent', label: 'Senior Sales Agent (Lead Management)' },
                { value: 'Inventory Specialist', label: 'Inventory Specialist (Car Listing & Inspection)' },
                { value: 'Owner / Principal', label: 'Owner / Principal (Full Admin Control)' }
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Business Email"
              type="email"
              placeholder="e.g. s.mwaura@crownmotors.co.ke"
              value={newMemberEmail}
              onChange={(e) => setNewMemberEmail(e.target.value)}
            />

            <Input
              label="Phone Number"
              placeholder="e.g. +254 711 222 333"
              value={newMemberPhone}
              onChange={(e) => setNewMemberPhone(e.target.value)}
              required
            />
          </div>

          <Input
            label="Avatar Photo URL (Optional)"
            placeholder="https://images.unsplash.com/photo-..."
            value={newMemberAvatar}
            onChange={(e) => setNewMemberAvatar(e.target.value)}
          />

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <Button variant="outline" size="md" type="button" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button variant="accent" size="md" type="submit">
              <Check className="w-4 h-4 text-[#17244B]" />
              <span>Confirm & Send Portal Invitation</span>
            </Button>
          </div>
        </form>
      </Modal>

      {/* MODAL 2: REASSIGN STAFF ROLE */}
      {showEditModal && (
        <Modal
          isOpen={!!showEditModal}
          onClose={() => setShowEditModal(null)}
          title={
            <div className="flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-blue-600" />
              <span>Reassign Role for {showEditModal.name}</span>
            </div>
          }
        >
          <form onSubmit={handleSaveEditRole} className="space-y-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
              <img src={showEditModal.avatar} alt={showEditModal.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="font-extrabold text-[#1E3063] text-sm">{showEditModal.name}</p>
                <p className="text-slate-500 font-medium">{showEditModal.email}</p>
              </div>
            </div>

            <Select
              label="Select New Staff Role"
              value={editRole}
              onChange={(e) => setEditRole(e.target.value as DealerTeamMember['role'])}
              options={[
                { value: 'Owner / Principal', label: 'Owner / Principal' },
                { value: 'Sales Manager', label: 'Sales Manager' },
                { value: 'Senior Sales Agent', label: 'Senior Sales Agent' },
                { value: 'Inventory Specialist', label: 'Inventory Specialist' }
              ]}
            />

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button variant="outline" size="md" type="button" onClick={() => setShowEditModal(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="md" type="submit">
                Save Updated Role
              </Button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
};

export default DashboardView;
