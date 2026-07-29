import React, { useState, useMemo } from 'react';
import { Vehicle, Mechanic, InspectionBooking, InspectionReport, InspectionPayment, InspectionRating, InspectionCategoryDetail } from '../types';
import { 
  INITIAL_MECHANICS, 
  INITIAL_INSPECTION_REPORTS, 
  INITIAL_INSPECTION_BOOKINGS, 
  INITIAL_INSPECTION_PAYMENTS, 
  INITIAL_INSPECTION_RATINGS 
} from '../data/mockInspections';
import { 
  ShieldCheck, 
  Search, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Clock, 
  DollarSign, 
  FileCheck, 
  UserCheck, 
  Award, 
  Wrench, 
  Calendar, 
  PlusCircle, 
  ChevronRight, 
  X, 
  Download, 
  Eye, 
  Lock, 
  AlertTriangle, 
  TrendingUp, 
  Landmark, 
  Building2, 
  Phone, 
  Mail,
  Sparkles,
  Percent,
  Check
} from 'lucide-react';
import { PageHeader, StatWidget, Card, CardHeader, CardTitle, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Badge, Button, Input, LazyImage } from '../components/ui';

interface InspectionsViewProps {
  vehicles: Vehicle[];
  initialSelectedVehicle?: Vehicle | null;
  onViewVehicleDetails?: (vehicleId: string) => void;
}

export const InspectionsView: React.FC<InspectionsViewProps> = ({ 
  vehicles, 
  initialSelectedVehicle,
  onViewVehicleDetails 
}) => {
  // State
  const [mechanics] = useState<Mechanic[]>(INITIAL_MECHANICS);
  const [reports, setReports] = useState<InspectionReport[]>(INITIAL_INSPECTION_REPORTS);
  const [bookings, setBookings] = useState<InspectionBooking[]>(INITIAL_INSPECTION_BOOKINGS);
  const [payments, setPayments] = useState<InspectionPayment[]>(INITIAL_INSPECTION_PAYMENTS);
  const [ratings, setRatings] = useState<InspectionRating[]>(INITIAL_INSPECTION_RATINGS);

  // Tabs
  const [activeTab, setActiveTab] = useState<'mechanics' | 'reports' | 'bookings' | 'payments' | 'book'>('mechanics');

  // Filters
  const [countyFilter, setCountyFilter] = useState<string>('All');
  const [specializationFilter, setSpecializationFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals & Selected items
  const [selectedMechanic, setSelectedMechanic] = useState<Mechanic | null>(null);
  const [selectedReport, setSelectedReport] = useState<InspectionReport | null>(null);

  // Booking Form State
  const [targetVehicleId, setTargetVehicleId] = useState<string>(initialSelectedVehicle?.id || (vehicles[0]?.id || 'custom'));
  const [customVehicleTitle, setCustomVehicleTitle] = useState<string>('');
  const [customVehicleLocation, setCustomVehicleLocation] = useState<string>('Westlands, Nairobi');
  const [chosenMechanicId, setChosenMechanicId] = useState<string>(mechanics[0]?.id || '');
  const [buyerName, setBuyerName] = useState<string>('');
  const [buyerPhone, setBuyerPhone] = useState<string>('');
  const [buyerEmail, setBuyerEmail] = useState<string>('');
  const [scheduledDate, setScheduledDate] = useState<string>('2026-08-02');
  const [scheduledTime, setScheduledTime] = useState<string>('10:00 AM');
  const [packageType, setPackageType] = useState<InspectionBooking['packageType']>('150-Point Comprehensive');
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);

  // Toast
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Package prices
  const packagePrices: Record<InspectionBooking['packageType'], number> = {
    '50-Point Essential': 7500,
    '150-Point Comprehensive': 12000,
    'VIP Import Audit': 15000
  };

  const currentPackagePrice = packagePrices[packageType];
  const commissionAmount = Math.round(currentPackagePrice * 0.15); // KAYAD 15%
  const mechanicPayoutAmount = currentPackagePrice - commissionAmount; // 85%

  // Filtered Mechanics
  const filteredMechanics = useMemo(() => {
    return mechanics.filter((m) => {
      if (countyFilter !== 'All' && !m.counties.includes(countyFilter)) return false;
      if (specializationFilter !== 'All') {
        const matchesSpec = m.specializations.some(s => s.toLowerCase().includes(specializationFilter.toLowerCase()));
        if (!matchesSpec) return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesQuery = m.name.toLowerCase().includes(q) || 
                             m.companyName.toLowerCase().includes(q) || 
                             m.specializations.some(s => s.toLowerCase().includes(q));
        if (!matchesQuery) return false;
      }
      return true;
    });
  }, [mechanics, countyFilter, specializationFilter, searchQuery]);

  // Handle create booking
  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerPhone) {
      showToast('Please fill in required contact information');
      return;
    }

    const matchedVeh = vehicles.find(v => v.id === targetVehicleId);
    const vehicleTitle = matchedVeh ? matchedVeh.title : (customVehicleTitle || 'Custom Vehicle Inspection');
    const vehicleLocation = matchedVeh ? `${matchedVeh.location}, ${matchedVeh.county}` : customVehicleLocation;
    const mechanicObj = mechanics.find(m => m.id === chosenMechanicId) || mechanics[0];

    const newBookingId = `INSP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: InspectionBooking = {
      id: newBookingId,
      vehicleId: matchedVeh?.id,
      vehicleTitle,
      vehicleLocation,
      buyerName,
      buyerPhone,
      buyerEmail,
      mechanicId: mechanicObj.id,
      mechanicName: mechanicObj.name,
      scheduledDate,
      scheduledTime,
      packageType,
      totalFee: currentPackagePrice,
      platformCommission: commissionAmount,
      netMechanicFee: mechanicPayoutAmount,
      status: 'Scheduled',
      paymentStatus: 'Escrow Held',
      createdAt: 'Just now'
    };

    const newPayment: InspectionPayment = {
      id: `PAY-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      bookingId: newBookingId,
      mechanicId: mechanicObj.id,
      mechanicName: mechanicObj.name,
      buyerName,
      vehicleTitle,
      grossAmount: currentPackagePrice,
      kayadCommission: commissionAmount,
      mechanicPayout: mechanicPayoutAmount,
      status: 'Held in Escrow',
      payoutRef: `ESCROW-LOCK-${newBookingId}`,
      timestamp: 'Just now'
    };

    setBookings([newBooking, ...bookings]);
    setPayments([newPayment, ...payments]);
    setBookingSuccess(true);

    setTimeout(() => {
      setBookingSuccess(false);
      setActiveTab('bookings');
      setBuyerName('');
      setBuyerPhone('');
      setBuyerEmail('');
    }, 1800);
  };

  // Release payout to mechanic
  const handleReleasePayout = (bookingId: string) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, paymentStatus: 'Released to Mechanic', status: 'Completed' } : b));
    setPayments(prev => prev.map(p => p.bookingId === bookingId ? { ...p, status: 'Released', payoutRef: `MPESA-REL-${Date.now()}` } : p));
    showToast(`Payment released directly to mechanic payout account!`);
  };

  // KPIs
  const totalCompletedReports = reports.length;
  const totalBookingsVolume = payments.reduce((sum, p) => sum + p.grossAmount, 0);
  const totalKayadCommission = payments.reduce((sum, p) => sum + p.kayadCommission, 0);
  const totalMechanicPayouts = payments.reduce((sum, p) => sum + p.mechanicPayout, 0);

  return (
    <div className="space-y-6 relative">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-[#1E3063] text-white px-5 py-3 rounded-2xl shadow-2xl border border-amber-400 flex items-center gap-3 animate-fade-in">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-xs font-extrabold">{toast}</span>
        </div>
      )}

      {/* Standalone Header */}
      <PageHeader
        badgeIcon={<Wrench className="w-4 h-4 text-emerald-600" />}
        badgeText="Independent Technical Marketplace"
        title="KAYAD Vehicle Inspection & Independent Mechanic Marketplace"
        description="Book SAE and NTSA certified independent automotive engineers for 150-point physical audits, OBD-II telemetry scans, and logbook VIN clearance. Inspection fees are held in secure escrow and released directly to mechanics upon digital report delivery."
        rightElement={
          <div className="flex items-center gap-2">
            <Button
              variant={activeTab === 'mechanics' ? 'primary' : 'outline'}
              size="md"
              onClick={() => setActiveTab('mechanics')}
            >
              <UserCheck className="w-4 h-4 text-amber-400" />
              <span>Browse Mechanics ({mechanics.length})</span>
            </Button>
            <Button
              variant={activeTab === 'book' ? 'accent' : 'outline'}
              size="md"
              onClick={() => setActiveTab('book')}
            >
              <PlusCircle className="w-4 h-4 text-[#17244B]" />
              <span>Book Inspection</span>
            </Button>
          </div>
        }
      />

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatWidget
          label="Verified Inspectors"
          value={`${mechanics.length} Engineers`}
          trend="NTSA & ASE Certified"
          trendType="positive"
          icon={<UserCheck className="w-4 h-4 text-emerald-600" />}
        />

        <StatWidget
          label="150-Point Reports Delivered"
          value={`${totalCompletedReports} Certified`}
          trend="100% VIN & OBD Scanned"
          trendType="positive"
          icon={<FileCheck className="w-4 h-4 text-blue-600" />}
        />

        <StatWidget
          label="Marketplace Volume"
          value={`Ksh ${totalBookingsVolume.toLocaleString()}`}
          trend={`Ksh ${totalKayadCommission.toLocaleString()} Commission (15%)`}
          trendType="positive"
          icon={<TrendingUp className="w-4 h-4 text-amber-500" />}
        />

        <StatWidget
          label="Mechanic Escrow Payouts"
          value={`Ksh ${totalMechanicPayouts.toLocaleString()}`}
          trend="85% Direct Mechanic Release"
          trendType="positive"
          icon={<DollarSign className="w-4 h-4 text-emerald-600" />}
        />
      </div>

      {/* Navigation Bar Tabs */}
      <div className="bg-white rounded-2xl p-1.5 shadow-card border border-slate-200 flex items-center gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('mechanics')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'mechanics'
              ? 'bg-[#1E3063] text-white shadow-sm'
              : 'text-slate-600 hover:text-[#1E3063] hover:bg-slate-50'
          }`}
        >
          <UserCheck className="w-4 h-4 text-amber-400" />
          <span>Mechanics Directory</span>
          <span className="bg-amber-400 text-[#17244B] text-[10px] font-extrabold px-2 py-0.5 rounded-full">
            {mechanics.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'reports'
              ? 'bg-[#1E3063] text-white shadow-sm'
              : 'text-slate-600 hover:text-[#1E3063] hover:bg-slate-50'
          }`}
        >
          <FileCheck className="w-4 h-4 text-emerald-400" />
          <span>Inspection Reports</span>
          <span className="bg-emerald-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
            {reports.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'bookings'
              ? 'bg-[#1E3063] text-white shadow-sm'
              : 'text-slate-600 hover:text-[#1E3063] hover:bg-slate-50'
          }`}
        >
          <Calendar className="w-4 h-4 text-blue-400" />
          <span>Bookings Queue</span>
          <span className="bg-blue-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
            {bookings.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('payments')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'payments'
              ? 'bg-[#1E3063] text-white shadow-sm'
              : 'text-slate-600 hover:text-[#1E3063] hover:bg-slate-50'
          }`}
        >
          <DollarSign className="w-4 h-4 text-emerald-400" />
          <span>Financial Ledger</span>
        </button>

        <button
          onClick={() => setActiveTab('book')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'book'
              ? 'bg-[#1E3063] text-white shadow-sm'
              : 'text-slate-600 hover:text-[#1E3063] hover:bg-slate-50'
          }`}
        >
          <PlusCircle className="w-4 h-4 text-amber-400" />
          <span>Book Mechanic Inspection</span>
        </button>
      </div>

      {/* TAB 1: MECHANICS DIRECTORY */}
      {activeTab === 'mechanics' && (
        <div className="space-y-6">
          {/* Search & Filter Bar */}
          <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="w-full md:w-80">
              <Input
                placeholder="Search mechanic name, company, or brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="w-4 h-4" />}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto text-xs">
              <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-xl border border-slate-200">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span className="font-bold text-slate-600">County:</span>
                <select
                  value={countyFilter}
                  onChange={(e) => setCountyFilter(e.target.value)}
                  className="bg-transparent font-extrabold text-[#1E3063] focus:outline-none"
                >
                  <option value="All">All Counties</option>
                  <option value="Nairobi">Nairobi</option>
                  <option value="Mombasa">Mombasa</option>
                  <option value="Nakuru">Nakuru</option>
                  <option value="Kiambu">Kiambu</option>
                  <option value="Eldoret">Eldoret</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-xl border border-slate-200">
                <Wrench className="w-3.5 h-3.5 text-blue-500" />
                <span className="font-bold text-slate-600">Specialization:</span>
                <select
                  value={specializationFilter}
                  onChange={(e) => setSpecializationFilter(e.target.value)}
                  className="bg-transparent font-extrabold text-[#1E3063] focus:outline-none"
                >
                  <option value="All">All Specializations</option>
                  <option value="Prado">Toyota 4x4 / Prado</option>
                  <option value="Subaru">Subaru AWD</option>
                  <option value="German">German Luxury (Merc/BMW)</option>
                  <option value="Import">Foreign Import Audit</option>
                  <option value="Hybrid">EV / Hybrid</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mechanics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredMechanics.map((mech) => (
              <Card key={mech.id} className="p-6 flex flex-col justify-between hover:border-amber-400 transition-all shadow-card hover:shadow-card-hover space-y-4">
                <div className="space-y-4">
                  {/* Header info */}
                  <div className="flex items-start gap-4">
                    <img
                      src={mech.avatar}
                      alt={mech.name}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow-sm shrink-0"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <Badge variant="verified" size="sm">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" /> NTSA Certified
                        </Badge>
                        <div className="flex items-center gap-1 text-amber-500 font-black text-xs">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{mech.rating}</span>
                          <span className="text-slate-400 font-normal">({mech.reviewsCount})</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-black text-[#1E3063] font-display">{mech.name}</h3>
                      <p className="text-xs text-slate-500 font-medium">{mech.companyName}</p>
                    </div>
                  </div>

                  {/* Badges & Counties */}
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-500" /> {mech.counties.join(', ')}
                    </span>
                    <span className="bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                      {mech.yearsExperience} Years Exp
                    </span>
                    <span className="bg-blue-50 text-blue-800 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                      {mech.inspectionsCompleted} Inspections
                    </span>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {mech.bio}
                  </p>

                  {/* Specialization Pills */}
                  <div className="space-y-1">
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Technical Focus:</p>
                    <div className="flex flex-wrap gap-1">
                      {mech.specializations.map((spec, i) => (
                        <span key={i} className="bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-md text-[10px] font-bold">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Pricing & CTA */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Standard Base Fee</span>
                    <p className="text-xl font-black text-[#1E3063] font-display">
                      Ksh {mech.baseFee.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedMechanic(mech)}
                    >
                      Profile & Reviews
                    </Button>
                    <Button
                      variant="accent"
                      size="sm"
                      onClick={() => {
                        setChosenMechanicId(mech.id);
                        setActiveTab('book');
                      }}
                    >
                      <Calendar className="w-3.5 h-3.5" /> Book Mechanic
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: INSPECTION REPORTS GALLERY */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <Card className="p-4 bg-slate-50 border border-slate-200 text-xs text-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <FileCheck className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <p className="font-extrabold text-[#1E3063]">150-Point Digital Diagnostic Certificates</p>
                <p className="text-slate-500 text-[11px]">Vehicles carrying completed reports feature verified VIN checks, OBD telemetry logs, and component scoring.</p>
              </div>
            </div>
            <Badge variant="success" size="md">
              100% Tamper-Proof Digital Verification
            </Badge>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reports.map((rep) => (
              <Card key={rep.id} className="p-5 space-y-4 hover:border-emerald-400 transition-all shadow-card hover:shadow-card-hover flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant={rep.verdict.includes('Passed') ? 'success' : 'escrow'} size="sm">
                      {rep.verdict}
                    </Badge>
                    <span className="font-mono text-[10px] text-slate-400 font-bold">{rep.id}</span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-[#1E3063] text-base font-display">{rep.vehicleTitle}</h4>
                    <p className="text-[11px] text-slate-500 font-medium">Inspected by {rep.mechanicName} ({rep.inspectionDate})</p>
                  </div>

                  {/* Score Dial Box */}
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-emerald-800 font-extrabold uppercase">150-Point Health Index</p>
                      <p className="text-3xl font-black text-emerald-950 font-display mt-0.5">{rep.overallScore}/100</p>
                    </div>
                    <div className="text-right text-[11px] font-bold space-y-0.5">
                      <p className="text-emerald-700">✓ VIN Matched</p>
                      <p className="text-emerald-700">✓ Logbook Verified</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 italic">
                    "{rep.inspectorSummary}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  {rep.vehicleId && (
                    <button
                      onClick={() => onViewVehicleDetails?.(rep.vehicleId!)}
                      className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" /> View Listing
                    </button>
                  )}
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setSelectedReport(rep)}
                  >
                    <FileCheck className="w-3.5 h-3.5 text-amber-400" /> Open Report
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: BOOKINGS QUEUE */}
      {activeTab === 'bookings' && (
        <Card className="overflow-hidden">
          <CardHeader className="bg-slate-50 border-b border-slate-200 py-4 flex flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2 text-[#1E3063]">
              <Calendar className="w-4 h-4 text-amber-500" />
              Active & Past Inspection Bookings
            </CardTitle>
          </CardHeader>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Vehicle Item</TableHead>
                <TableHead>Buyer</TableHead>
                <TableHead>Assigned Mechanic</TableHead>
                <TableHead>Scheduled Date</TableHead>
                <TableHead>Fee (Escrow)</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((b) => (
                <TableRow key={b.id} className="hover:bg-slate-50">
                  <TableCell className="font-mono font-bold text-xs text-[#1E3063]">{b.id}</TableCell>
                  <TableCell className="font-extrabold text-xs text-[#1E3063]">{b.vehicleTitle}</TableCell>
                  <TableCell className="text-xs text-slate-700 font-medium">{b.buyerName}</TableCell>
                  <TableCell className="text-xs font-bold text-slate-800">{b.mechanicName}</TableCell>
                  <TableCell className="text-xs text-slate-600">{b.scheduledDate} ({b.scheduledTime})</TableCell>
                  <TableCell className="font-black text-xs text-slate-900">Ksh {b.totalFee.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={b.status === 'Completed' ? 'success' : 'escrow'} size="sm">
                      {b.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {b.paymentStatus === 'Escrow Held' && (
                        <Button
                          variant="accent"
                          size="sm"
                          onClick={() => handleReleasePayout(b.id)}
                        >
                          Release Fee
                        </Button>
                      )}
                      {b.reportId && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const rep = reports.find(r => r.id === b.reportId);
                            if (rep) setSelectedReport(rep);
                          }}
                        >
                          View Report
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 4: FINANCIAL LEDGER */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-5 bg-gradient-to-br from-[#1E3063] to-slate-900 text-white space-y-1">
              <p className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">Gross Marketplace Revenue</p>
              <p className="text-2xl font-black font-display">Ksh {totalBookingsVolume.toLocaleString()}</p>
              <p className="text-xs text-slate-300">100% Audited Payment Volume</p>
            </Card>

            <Card className="p-5 bg-amber-500 text-[#17244B] space-y-1">
              <p className="text-[10px] font-extrabold uppercase tracking-wider">KAYAD Commission (15%)</p>
              <p className="text-2xl font-black font-display">Ksh {totalKayadCommission.toLocaleString()}</p>
              <p className="text-xs font-bold opacity-80">Retained Platform Facilitation Fee</p>
            </Card>

            <Card className="p-5 bg-emerald-700 text-white space-y-1">
              <p className="text-[10px] text-emerald-200 font-bold uppercase tracking-wider">Net Mechanic Payouts (85%)</p>
              <p className="text-2xl font-black font-display">Ksh {totalMechanicPayouts.toLocaleString()}</p>
              <p className="text-xs text-emerald-100">Escrow Disbursed Direct to Engineers</p>
            </Card>
          </div>

          <Card className="overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-200 py-4">
              <CardTitle className="text-base text-[#1E3063] flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-600" /> Inspection Payments Ledger
              </CardTitle>
            </CardHeader>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment Ref</TableHead>
                  <TableHead>Booking Ref</TableHead>
                  <TableHead>Mechanic Recipient</TableHead>
                  <TableHead>Gross Fee</TableHead>
                  <TableHead>KAYAD 15% Fee</TableHead>
                  <TableHead>Mechanic 85% Net</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Audit Ref</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((p) => (
                  <TableRow key={p.id} className="hover:bg-slate-50">
                    <TableCell className="font-mono font-bold text-xs text-[#1E3063]">{p.id}</TableCell>
                    <TableCell className="font-mono text-xs text-slate-600">{p.bookingId}</TableCell>
                    <TableCell className="font-extrabold text-xs text-slate-900">{p.mechanicName}</TableCell>
                    <TableCell className="font-bold text-xs">Ksh {p.grossAmount.toLocaleString()}</TableCell>
                    <TableCell className="text-xs font-bold text-amber-700">Ksh {p.kayadCommission.toLocaleString()}</TableCell>
                    <TableCell className="text-xs font-black text-emerald-700">Ksh {p.mechanicPayout.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={p.status === 'Released' ? 'success' : 'escrow'} size="sm">
                        {p.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-[11px] text-slate-400">{p.payoutRef}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      )}

      {/* TAB 5: BOOK MECHANIC INSPECTION FORM */}
      {activeTab === 'book' && (
        <Card className="p-6 max-w-3xl mx-auto space-y-6">
          <div>
            <Badge variant="verified" size="md">
              <Wrench className="w-4 h-4 text-emerald-600" /> Independent Inspection Booking Portal
            </Badge>
            <h3 className="text-2xl font-black text-[#1E3063] font-display mt-2">
              Request Vehicle Technical Inspection
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Book a verified independent mechanic to inspect a marketplace vehicle or custom private car. Inspection fees are safely held in escrow and disbursed directly to the mechanic upon report upload.
            </p>
          </div>

          {bookingSuccess ? (
            <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-2xl text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-xl font-bold text-emerald-950">Inspection Scheduled & Escrow Reserved!</h4>
              <p className="text-xs text-emerald-800">
                Your mechanic has been notified. The inspection fee is held safely in KAYAD Escrow.
              </p>
            </div>
          ) : (
            <form onSubmit={handleCreateBooking} className="space-y-4 text-xs">
              {/* Select Package */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700">Choose Inspection Package</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { type: '50-Point Essential', price: 7500, desc: 'Engine, transmission & OBD scan' },
                    { type: '150-Point Comprehensive', price: 12000, desc: 'Full chassis, suspension, VIN & road test' },
                    { type: 'VIP Import Audit', price: 15000, desc: 'Port inspection, salt rust check & KRA clearance' }
                  ].map((pkg) => (
                    <button
                      key={pkg.type}
                      type="button"
                      onClick={() => setPackageType(pkg.type as any)}
                      className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        packageType === pkg.type
                          ? 'bg-[#1E3063] text-white border-[#1E3063] shadow-md ring-2 ring-amber-400/30'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div>
                        <p className="font-extrabold text-xs">{pkg.type}</p>
                        <p className={`text-[10px] mt-1 ${packageType === pkg.type ? 'text-slate-300' : 'text-slate-500'}`}>
                          {pkg.desc}
                        </p>
                      </div>
                      <p className={`text-base font-black font-display mt-3 ${packageType === pkg.type ? 'text-amber-400' : 'text-[#1E3063]'}`}>
                        Ksh {pkg.price.toLocaleString()}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Vehicle Selection */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Select Marketplace Vehicle or Custom Entry</label>
                <select
                  value={targetVehicleId}
                  onChange={(e) => setTargetVehicleId(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-white font-bold text-xs text-[#1E3063] focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.title} ({v.location}, {v.county} - Ksh {v.price.toLocaleString()})
                    </option>
                  ))}
                  <option value="custom">+ Other Vehicle (Custom Location / External)</option>
                </select>
              </div>

              {targetVehicleId === 'custom' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Custom Vehicle Title</label>
                    <Input
                      placeholder="e.g. 2019 Toyota Rav4 2.0L"
                      value={customVehicleTitle}
                      onChange={(e) => setCustomVehicleTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Vehicle Location / Address</label>
                    <Input
                      placeholder="e.g. Seller Yard, Westlands"
                      value={customVehicleLocation}
                      onChange={(e) => setCustomVehicleLocation(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              {/* Select Mechanic */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Select Assigned Certified Mechanic</label>
                <select
                  value={chosenMechanicId}
                  onChange={(e) => setChosenMechanicId(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-white font-bold text-xs text-[#1E3063] focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  {mechanics.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.companyName} • {m.counties.join('/')} • Base: Ksh {m.baseFee.toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              {/* Schedule Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Preferred Inspection Date</label>
                  <Input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Time Slot</label>
                  <select
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 bg-white font-bold text-xs text-[#1E3063] focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="09:00 AM">09:00 AM (Morning Audit)</option>
                    <option value="11:30 AM">11:30 AM (Midday Audit)</option>
                    <option value="02:30 PM">02:30 PM (Afternoon Audit)</option>
                    <option value="04:30 PM">04:30 PM (Evening Audit)</option>
                  </select>
                </div>
              </div>

              {/* Buyer Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Your Full Name</label>
                  <Input
                    placeholder="e.g. Peter Ochieng"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">M-PESA / Phone Number</label>
                  <Input
                    placeholder="e.g. +254 712 345 678"
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Email Address</label>
                  <Input
                    placeholder="e.g. peter@example.com"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Financial Payment Split Box */}
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs space-y-2">
                <div className="flex justify-between items-center font-extrabold text-emerald-950">
                  <span className="flex items-center gap-1">
                    <Lock className="w-4 h-4 text-emerald-600" />
                    Marketplace Fee & Escrow Split
                  </span>
                  <span className="text-lg">Ksh {currentPackagePrice.toLocaleString()}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-emerald-200/80 text-slate-700">
                  <div>
                    <span className="text-slate-500 font-medium">KAYAD Facilitation (15%):</span>
                    <p className="font-bold text-amber-800">Ksh {commissionAmount.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Mechanic Net Escrow (85%):</span>
                    <p className="font-bold text-emerald-800">Ksh {mechanicPayoutAmount.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                variant="accent"
                size="lg"
                fullWidth
              >
                <Lock className="w-4 h-4 text-[#17244B]" />
                <span>Confirm Booking & Hold Fee in Escrow</span>
              </Button>
            </form>
          )}
        </Card>
      )}

      {/* MODAL 1: MECHANIC PROFILE & REVIEWS */}
      {selectedMechanic && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <Card className="max-w-2xl w-full p-6 space-y-5 bg-white relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedMechanic(null)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-start gap-4">
              <img
                src={selectedMechanic.avatar}
                alt={selectedMechanic.name}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-md"
              />
              <div className="space-y-1">
                <Badge variant="verified" size="sm">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> NTSA Certified Engineer
                </Badge>
                <h3 className="text-xl font-black text-[#1E3063] font-display">{selectedMechanic.name}</h3>
                <p className="text-xs font-bold text-slate-600">{selectedMechanic.companyName}</p>
                <p className="text-xs text-slate-500">{selectedMechanic.title}</p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
              <p className="font-bold text-[#1E3063]">Engineer Bio & Background</p>
              <p className="text-slate-600 leading-relaxed">{selectedMechanic.bio}</p>
            </div>

            {/* Certifications */}
            <div className="space-y-1.5 text-xs">
              <p className="font-bold text-slate-700 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500" /> Active Technical Certifications:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedMechanic.certifications.map((cert, i) => (
                  <span key={i} className="bg-emerald-50 text-emerald-900 border border-emerald-200 px-3 py-1 rounded-lg font-bold">
                    ✓ {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="space-y-2 text-xs">
              <p className="font-bold text-slate-700 flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Customer Ratings & Reviews:
              </p>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {ratings.filter(r => r.mechanicId === selectedMechanic.id).map((r) => (
                  <div key={r.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-[#1E3063]">{r.buyerName}</span>
                      <span className="text-amber-500 font-black">★ {r.rating}.0</span>
                    </div>
                    <p className="text-slate-600 text-[11px] italic">"{r.comment}"</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <Button
                variant="outline"
                size="md"
                onClick={() => setSelectedMechanic(null)}
              >
                Close Profile
              </Button>
              <Button
                variant="accent"
                size="md"
                onClick={() => {
                  setChosenMechanicId(selectedMechanic.id);
                  setSelectedMechanic(null);
                  setActiveTab('book');
                }}
              >
                <Calendar className="w-3.5 h-3.5" /> Book This Engineer
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* MODAL 2: 150-POINT INSPECTION REPORT VIEWER */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <Card className="max-w-3xl w-full p-6 space-y-6 bg-white relative max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setSelectedReport(null)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Certificate Header */}
            <div className="border-b border-slate-200 pb-4 space-y-1">
              <div className="flex items-center justify-between">
                <Badge variant="verified" size="sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Official KAYAD Inspection Certificate
                </Badge>
                <span className="font-mono text-xs text-slate-400 font-bold">{selectedReport.id}</span>
              </div>
              <h3 className="text-2xl font-black text-[#1E3063] font-display mt-1">
                {selectedReport.vehicleTitle}
              </h3>
              <p className="text-xs text-slate-500">
                Inspected on {selectedReport.inspectionDate} by <strong className="text-slate-800">{selectedReport.mechanicName}</strong> ({selectedReport.mechanicCompany})
              </p>
            </div>

            {/* Health Score Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-gradient-to-br from-[#1E3063] to-slate-900 text-white rounded-2xl">
              <div className="sm:col-span-2 space-y-1">
                <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Overall Verdict</p>
                <p className="text-xl font-black text-white font-display">{selectedReport.verdict}</p>
                <p className="text-xs text-slate-300 leading-relaxed pt-1 italic">
                  "{selectedReport.inspectorSummary}"
                </p>
              </div>
              <div className="p-4 bg-white/10 rounded-xl border border-white/15 text-center flex flex-col justify-center">
                <p className="text-[10px] text-slate-300 font-bold uppercase">Health Index</p>
                <p className="text-4xl font-black text-amber-400 font-display mt-0.5">{selectedReport.overallScore}/100</p>
              </div>
            </div>

            {/* Category Breakdown Grid */}
            <div className="space-y-3">
              <p className="font-extrabold text-[#1E3063] text-sm font-display flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-amber-500" /> 150-Point Technical Category Breakdown:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {(Object.entries(selectedReport.categoryScores) as [string, InspectionCategoryDetail][]).map(([catKey, detail]) => (
                  <div key={catKey} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-[#1E3063] capitalize">{catKey.replace(/([A-Z])/g, ' $1')}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        detail.status === 'Pass' ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'
                      }`}>
                        {detail.score}% ({detail.status})
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600">{detail.notes}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* OBD Diagnostic Codes */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
              <p className="font-bold text-[#1E3063]">OBD-II Telemetry & ECU Trouble Codes</p>
              <div className="flex flex-wrap gap-2">
                {selectedReport.obdDiagnosticCodes.map((code, i) => (
                  <span key={i} className="font-mono bg-white px-2.5 py-1 rounded-md border border-slate-200 font-bold text-slate-800">
                    {code}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex justify-between items-center pt-3 border-t border-slate-200">
              <div className="text-xs text-slate-500 font-bold">
                ✓ KRA VIN & TIMS Title Verified
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setSelectedReport(null)}
                >
                  Close
                </Button>
                <Button
                  variant="accent"
                  size="md"
                  onClick={() => showToast(`Report PDF download initiated for ${selectedReport.id}`)}
                >
                  <Download className="w-4 h-4 text-[#17244B]" /> Download PDF Report
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default InspectionsView;
