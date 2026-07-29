import React, { useState, useMemo } from 'react';
import { EscrowTransaction } from '../types';
import { 
  Shield, 
  Lock, 
  CheckCircle2, 
  Landmark, 
  Clock, 
  ArrowRight, 
  Search, 
  ShieldCheck, 
  FileCheck, 
  UserCheck, 
  Building2,
  Sparkles,
  ChevronRight,
  Info,
  PlusCircle,
  AlertTriangle,
  History,
  TrendingUp,
  DollarSign
} from 'lucide-react';
import { PageHeader, StatWidget, Card, CardHeader, CardTitle, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Badge, Button, Input } from '../components/ui';

interface EscrowViewProps {
  deals: EscrowTransaction[];
}

export const EscrowView: React.FC<EscrowViewProps> = ({ deals: initialDeals }) => {
  const [dealsList, setDealsList] = useState<EscrowTransaction[]>(initialDeals);
  const [dealSearch, setDealSearch] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'create' | 'rules'>('dashboard');
  const [selectedDeal, setSelectedDeal] = useState<EscrowTransaction | null>(initialDeals[0] || null);

  // New Escrow Form State
  const [newSellerType, setNewSellerType] = useState<'Private Seller' | 'Verified Dealer'>('Private Seller');
  const [newVehicleTitle, setNewVehicleTitle] = useState<string>('');
  const [newAmount, setNewAmount] = useState<string>('');
  const [newBuyerName, setNewBuyerName] = useState<string>('');
  const [newSellerName, setNewSellerName] = useState<string>('');
  const [formSuccess, setFormSuccess] = useState<boolean>(false);

  const steps = [
    { num: 1, title: '1. Vault Deposit', desc: 'Buyer deposits purchase price into bank-backed KAYAD Escrow Vault.' },
    { num: 2, title: '2. 150-Point Inspection', desc: 'Certified KAYAD field engineer conducts physical inspection & VIN check.' },
    { num: 3, title: '3. NTSA TIMS Transfer', desc: 'Logbook title transfer submitted and verified on NTSA portal.' },
    { num: 4, title: '4. Verified Release', desc: 'Buyer approves release and seller receives funds instantaneously.' }
  ];

  const filteredDeals = useMemo(() => {
    if (!dealSearch) return dealsList;
    const q = dealSearch.toLowerCase();
    return dealsList.filter(
      (d) =>
        d.id.toLowerCase().includes(q) ||
        d.vehicleTitle.toLowerCase().includes(q) ||
        d.buyerName.toLowerCase().includes(q) ||
        d.sellerName.toLowerCase().includes(q)
    );
  }, [dealsList, dealSearch]);

  const totalVaultValue = dealsList.reduce((sum, d) => sum + d.amount, 0);

  const handleCreateEscrow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVehicleTitle || !newAmount || !newBuyerName || !newSellerName) return;

    const newDeal: EscrowTransaction = {
      id: `ESC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      vehicleId: `v-${Date.now()}`,
      vehicleTitle: newVehicleTitle,
      amount: Number(newAmount),
      buyerName: newBuyerName,
      sellerName: newSellerName,
      status: 'Deposit Deposited',
      step: 1,
      updatedAt: 'Just now'
    };

    setDealsList([newDeal, ...dealsList]);
    setSelectedDeal(newDeal);
    setFormSuccess(true);

    setTimeout(() => {
      setFormSuccess(false);
      setActiveTab('dashboard');
      setNewVehicleTitle('');
      setNewAmount('');
      setNewBuyerName('');
      setNewSellerName('');
    }, 1500);
  };

  const advanceDealStep = (dealId: string) => {
    const statusSequence: EscrowTransaction['status'][] = [
      'Deposit Deposited',
      'Inspection Scheduled',
      'Inspection Approved',
      'Title Transfer',
      'Completed'
    ];

    setDealsList(prev => prev.map(d => {
      if (d.id === dealId) {
        const nextStep = Math.min(d.step + 1, 5);
        const nextStatus = statusSequence[nextStep - 1] || 'Completed';
        const updated = { ...d, step: nextStep, status: nextStatus, updatedAt: 'Just now' };
        if (selectedDeal?.id === dealId) setSelectedDeal(updated);
        return updated;
      }
      return d;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Standalone Header */}
      <PageHeader
        badgeIcon={<Lock className="w-4 h-4 text-amber-500" />}
        badgeText="Standalone Business Module"
        title="KAYAD Escrow Vault & Financial Settlement Portal"
        description="Bank-backed custodian payment protection for high-value vehicle transactions in East Africa. Protects buyers and sellers against fraud through verified 150-point technical audits and NTSA TIMS logbook clearance."
        rightElement={
          <div className="flex items-center gap-2">
            <Button
              variant={activeTab === 'dashboard' ? 'primary' : 'outline'}
              size="md"
              onClick={() => setActiveTab('dashboard')}
            >
              <Lock className="w-4 h-4 text-amber-400" />
              <span>Active Vault Dashboard</span>
            </Button>
            <Button
              variant={activeTab === 'create' ? 'primary' : 'outline'}
              size="md"
              onClick={() => setActiveTab('create')}
            >
              <PlusCircle className="w-4 h-4 text-amber-400" />
              <span>Initiate New Vault</span>
            </Button>
          </div>
        }
      />

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatWidget
          label="Total Locked Vault Volume"
          value={`Ksh ${totalVaultValue.toLocaleString()}`}
          trend="Custodian Partner Banks"
          trendType="positive"
          icon={<Landmark className="w-4 h-4 text-emerald-600" />}
        />

        <StatWidget
          label="Active Protected Deals"
          value={dealsList.length}
          trend="100% In Compliance"
          trendType="positive"
          icon={<Lock className="w-4 h-4 text-amber-500" />}
        />

        <StatWidget
          label="Avg Settlement Time"
          value="< 36 Hours"
          trend="Instant Bank Transfer"
          trendType="neutral"
          icon={<Clock className="w-4 h-4 text-blue-500" />}
        />

        <StatWidget
          label="Logbook Audit Clearance"
          value="100% Authentic"
          trend="NTSA TIMS Realtime Sync"
          trendType="positive"
          icon={<FileCheck className="w-4 h-4 text-emerald-600" />}
        />
      </div>

      {/* Dynamic Module Nav Tabs */}
      <div className="bg-white rounded-2xl p-1.5 shadow-card border border-slate-200 flex items-center gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'dashboard'
              ? 'bg-[#1E3063] text-white shadow-sm'
              : 'text-slate-600 hover:text-[#1E3063] hover:bg-slate-50'
          }`}
        >
          <Lock className="w-4 h-4 text-amber-400" />
          <span>Active Vault Transactions Queue</span>
          <span className="bg-amber-400 text-[#17244B] text-[10px] font-extrabold px-2 py-0.5 rounded-full">
            {dealsList.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('create')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'create'
              ? 'bg-[#1E3063] text-white shadow-sm'
              : 'text-slate-600 hover:text-[#1E3063] hover:bg-slate-50'
          }`}
        >
          <PlusCircle className="w-4 h-4 text-amber-400" />
          <span>Initiate Custom Escrow Agreement</span>
        </button>

        <button
          onClick={() => setActiveTab('rules')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'rules'
              ? 'bg-[#1E3063] text-white shadow-sm'
              : 'text-slate-600 hover:text-[#1E3063] hover:bg-slate-50'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Business Rules & Eligibility Policy</span>
        </button>
      </div>

      {/* TAB 1: DASHBOARD & ACTIVE TRANSACTIONS */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Interactive 4-Step Escrow Protocol Banner */}
          <Card className="p-6 bg-gradient-to-br from-[#1E3063] via-[#17244B] to-slate-900 text-white border border-amber-400/30 space-y-4 shadow-lg">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-amber-400 font-extrabold text-xs uppercase tracking-wider font-display">
                <Shield className="w-4 h-4" /> Official KAYAD Escrow Vault Protocol
              </div>
              <span className="text-xs text-slate-300 font-medium">
                Bank Custodian Partnerships: Standard Chartered Bank & NCBA Kenya
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 text-xs">
              {steps.map((s) => (
                <div key={s.num} className="bg-white/10 border border-white/15 p-4 rounded-xl space-y-1.5 backdrop-blur-md">
                  <span className="w-7 h-7 rounded-full bg-amber-400 text-[#17244B] font-black flex items-center justify-center text-xs font-display shadow-sm">
                    {s.num}
                  </span>
                  <p className="font-extrabold text-white text-xs font-display pt-1">{s.title}</p>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-medium">{s.desc}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Filter & Search Bar */}
          <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="w-full sm:w-96">
              <Input
                placeholder="Search Deal ID, vehicle title, buyer or seller..."
                value={dealSearch}
                onChange={(e) => setDealSearch(e.target.value)}
                icon={<Search className="w-4 h-4" />}
              />
            </div>

            <div className="text-xs text-slate-500 font-bold flex items-center gap-2">
              <span>Protected Queue Balance:</span>
              <span className="bg-amber-100 text-amber-900 px-3 py-1 rounded-lg font-black text-sm">
                Ksh {totalVaultValue.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Active Transactions Table */}
          <Card className="overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-200 py-4 flex flex-row items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2 text-[#1E3063]">
                <Lock className="w-4 h-4 text-amber-500" />
                Live Escrow Vault Transaction Queue
              </CardTitle>
            </CardHeader>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Deal Ref</TableHead>
                  <TableHead>Vehicle Item</TableHead>
                  <TableHead>Vault Balance</TableHead>
                  <TableHead>Parties</TableHead>
                  <TableHead>Current Stage</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDeals.map((d) => (
                  <TableRow 
                    key={d.id} 
                    className={`hover:bg-slate-50 transition-colors ${
                      selectedDeal?.id === d.id ? 'bg-amber-50/50' : ''
                    }`}
                  >
                    <TableCell className="font-mono font-extrabold text-xs text-[#1E3063]">{d.id}</TableCell>
                    <TableCell className="font-extrabold text-xs text-[#1E3063]">{d.vehicleTitle}</TableCell>
                    <TableCell className="font-black text-xs text-slate-900">Ksh {d.amount.toLocaleString()}</TableCell>
                    <TableCell className="font-medium text-xs text-slate-600">
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-800">{d.buyerName} <span className="text-slate-400 font-normal">(Buyer)</span></p>
                        <p className="text-slate-500">{d.sellerName} <span className="text-slate-400 font-normal">(Seller)</span></p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={d.status === 'Completed' ? 'success' : 'escrow'} size="sm">
                        <CheckCircle2 className="w-3 h-3" /> {d.status} (Step {d.step}/4)
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setSelectedDeal(d)}
                        >
                          <span>Inspect</span>
                        </Button>
                        {d.step < 4 && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => advanceDealStep(d.id)}
                            title="Simulate Next Workflow Step"
                          >
                            <span>Advance Step</span>
                            <ChevronRight className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          {/* Selected Deal Details Inspector */}
          {selectedDeal && (
            <Card className="p-6 bg-slate-50 border border-slate-200 space-y-4 animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <span className="font-mono text-xs text-slate-400 font-bold uppercase">{selectedDeal.id}</span>
                  <h3 className="text-lg font-black text-[#1E3063] font-display">{selectedDeal.vehicleTitle}</h3>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Locked Vault Amount</p>
                  <p className="text-2xl font-black text-[#1E3063]">Ksh {selectedDeal.amount.toLocaleString()}</p>
                </div>
              </div>

              {/* Workflow Stepper */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {[
                  { step: 1, label: 'Vault Deposit', desc: 'Bank Verified' },
                  { step: 2, label: '150-Pt Audit', desc: 'Engine & VIN Clear' },
                  { step: 3, label: 'NTSA Title', desc: 'TIMS Logbook Sync' },
                  { step: 4, label: 'Funds Release', desc: 'Instant Bank Transfer' },
                ].map((st) => {
                  const isDone = selectedDeal.step >= st.step;
                  const isCurrent = selectedDeal.step === st.step;
                  return (
                    <div
                      key={st.step}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                        isDone
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : isCurrent
                          ? 'bg-amber-50 border-amber-300 text-amber-900 ring-2 ring-amber-400/30'
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-black uppercase">Step {st.step}</span>
                        {isDone ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Clock className="w-4 h-4 text-slate-300" />}
                      </div>
                      <p className="font-extrabold">{st.label}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{st.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
                <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Buyer Verification</p>
                  <p className="font-extrabold text-[#1E3063]">{selectedDeal.buyerName}</p>
                  <p className="text-emerald-700 font-bold">✓ KRA PIN & National ID Verified</p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Seller Verification</p>
                  <p className="font-extrabold text-[#1E3063]">{selectedDeal.sellerName}</p>
                  <p className="text-emerald-700 font-bold">✓ Verified Logbook Owner</p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Custody Bank Account</p>
                  <p className="font-extrabold text-[#1E3063]">Standard Chartered Kenya</p>
                  <p className="text-slate-500 font-medium">Vault ID: SCB-KE-990214</p>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                {selectedDeal.step < 4 ? (
                  <Button
                    variant="accent"
                    size="md"
                    onClick={() => advanceDealStep(selectedDeal.id)}
                  >
                    <span>Advance Workflow to Step {selectedDeal.step + 1}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Badge variant="success" size="md">
                    ✓ Transaction Fully Settled
                  </Badge>
                )}
              </div>
            </Card>
          )}
        </div>
      )}

      {/* TAB 2: INITIATE NEW ESCROW TRANSACTION FORM */}
      {activeTab === 'create' && (
        <Card className="p-6 max-w-3xl mx-auto space-y-6">
          <div>
            <Badge variant="escrow" size="md">
              <Lock className="w-4 h-4 text-amber-500" /> Custom Escrow Agreement
            </Badge>
            <h3 className="text-2xl font-black text-[#1E3063] font-display mt-2">
              Initiate Bank-Backed Escrow Agreement
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Create a secure Escrow Vault deposit agreement for any vehicle transaction. Funds will be deposited into the neutral custodian account and held until inspection and NTSA TIMS logbook transfer are verified.
            </p>
          </div>

          {formSuccess ? (
            <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-2xl text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-xl font-bold text-emerald-950">Escrow Agreement Created!</h4>
              <p className="text-xs text-emerald-800">
                Escrow Vault agreement has been generated and added to the active transaction queue.
              </p>
            </div>
          ) : (
            <form onSubmit={handleCreateEscrow} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700">Seller Category</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setNewSellerType('Private Seller')}
                    className={`p-3 rounded-xl border font-bold flex items-center justify-center gap-2 cursor-pointer ${
                      newSellerType === 'Private Seller'
                        ? 'bg-[#1E3063] text-white border-[#1E3063]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <UserCheck className="w-4 h-4 text-amber-400" />
                    <span>Private Seller (Mandatory Escrow)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewSellerType('Verified Dealer')}
                    className={`p-3 rounded-xl border font-bold flex items-center justify-center gap-2 cursor-pointer ${
                      newSellerType === 'Verified Dealer'
                        ? 'bg-[#1E3063] text-white border-[#1E3063]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <Building2 className="w-4 h-4 text-amber-400" />
                    <span>Verified Dealer (Escrow Enabled)</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Vehicle Title & Spec</label>
                  <Input
                    placeholder="e.g. 2021 Toyota Prado TX 2.8L"
                    value={newVehicleTitle}
                    onChange={(e) => setNewVehicleTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Agreed Sale Price (Ksh)</label>
                  <Input
                    type="number"
                    placeholder="e.g. 4500000"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Buyer Full Name</label>
                  <Input
                    placeholder="e.g. James Mwangi"
                    value={newBuyerName}
                    onChange={(e) => setNewBuyerName(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Seller / Business Name</label>
                  <Input
                    placeholder="e.g. Samuel K. / Rift Valley Motors"
                    value={newSellerName}
                    onChange={(e) => setNewSellerName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 space-y-1">
                <p className="font-bold text-[#17244B] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  KAYAD Escrow Vault Guarantee Policy
                </p>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Funds will be deposited directly into Standard Chartered Custodian Account #SCB-KE-990214. KAYAD holds zero-liability release authorization until physical 150-point inspection and NTSA TIMS logbook clearance pass.
                </p>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
              >
                <Lock className="w-4 h-4 text-amber-400" />
                <span>Create Escrow Agreement & Generate Vault ID</span>
              </Button>
            </form>
          )}
        </Card>
      )}

      {/* TAB 3: RULES & ELIGIBILITY POLICY */}
      {activeTab === 'rules' && (
        <Card className="p-6 space-y-6">
          <div className="flex items-center gap-2 text-[#1E3063] font-black text-lg font-display">
            <ShieldCheck className="w-6 h-6 text-amber-500" />
            <span>KAYAD Escrow Vault Business & Compliance Policy</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700">
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <h4 className="font-extrabold text-[#1E3063] text-sm flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-amber-600" />
                1. Private Seller Listings (Mandatory)
              </h4>
              <p className="leading-relaxed">
                To eliminate individual seller scam risks in Kenya (phantom vehicle listings, falsified logbooks, or double-selling), <strong>all Private Seller transactions require mandatory KAYAD Escrow Vault protection</strong>.
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-600">
                <li>Buyer deposits funds directly into the Escrow Vault</li>
                <li>Seller cannot access funds until NTSA TIMS transfer succeeds</li>
                <li>150-Point physical inspection is mandatory before payout</li>
              </ul>
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <h4 className="font-extrabold text-[#1E3063] text-sm flex items-center gap-2">
                <Building2 className="w-4 h-4 text-amber-600" />
                2. Verified Dealer Listings (Opt-In / Explicitly Enabled)
              </h4>
              <p className="leading-relaxed">
                Licensed commercial dealers with physical showrooms have verified credit ratings. Escrow badges and Escrow Buy flows appear <strong>ONLY when the dealer explicitly enables Escrow Vault protection</strong> for that specific vehicle.
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-600">
                <li>Dealers can offer standard direct payment or Escrow Vault</li>
                <li>Escrow badges never appear on dealer cars without explicit opt-in</li>
                <li>Buyer gets instant bank release or escrow protection based on dealer setting</li>
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default EscrowView;
