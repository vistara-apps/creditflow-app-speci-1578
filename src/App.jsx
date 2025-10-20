import React, { useState, useEffect } from 'react';
import { useAccount, useChainId, useSwitchChain } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  PiggyBank,
  User,
  Menu,
  X,
  Shield,
  Zap,
  Target,
  ArrowUp,
  ArrowDown,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

// Mock API for credit scoring
const mockCreditAPI = {
  async getCreditScore(address) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock logic based on address
    const hash = address.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    const scores = ['A', 'B', 'C'];
    const tierIndex = Math.abs(hash) % 3;
    const tier = scores[tierIndex];
    
    const scoreRanges = { A: [750, 850], B: [650, 749], C: [550, 649] };
    const [min, max] = scoreRanges[tier];
    const score = Math.floor(Math.random() * (max - min + 1)) + min;
    
    return {
      tier,
      score,
      maxLTV: tier === 'A' ? 1.4 : tier === 'B' ? 1.2 : 1.0,
      interestRate: tier === 'A' ? 5.5 : tier === 'B' ? 7.5 : 10.0
    };
  }
};

function Sidebar({ activeSection, setActiveSection, isMobileOpen, setIsMobileOpen }) {
  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'borrow', name: 'Borrow', icon: TrendingUp },
    { id: 'lend', name: 'Lend', icon: PiggyBank },
    { id: 'profile', name: 'Profile', icon: User },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-surface border-r border-border z-50
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:z-auto
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-text-primary">CreditFlow</span>
            </div>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden text-text-secondary hover:text-text-primary"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsMobileOpen(false);
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left
                    transition-all duration-200
                    ${activeSection === item.id
                      ? 'bg-primary bg-opacity-20 text-primary border border-primary border-opacity-30'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-light'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}

function Header({ setIsMobileOpen }) {
  return (
    <header className="bg-surface border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="lg:hidden text-text-secondary hover:text-text-primary"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden lg:block">
            <h1 className="text-2xl font-semibold text-text-primary">Credit Dashboard</h1>
            <p className="text-text-secondary">Manage your undercollateralized loans</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-2 px-3 py-2 bg-surface-light rounded-lg">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm text-text-secondary">Monad Network</span>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}

function CreditScoreCard({ creditData, loading }) {
  const getTierColor = (tier) => {
    switch (tier) {
      case 'A': return 'text-success';
      case 'B': return 'text-warning';
      case 'C': return 'text-danger';
      default: return 'text-text-secondary';
    }
  };

  const getTierBg = (tier) => {
    switch (tier) {
      case 'A': return 'bg-success bg-opacity-20 border-success border-opacity-30';
      case 'B': return 'bg-warning bg-opacity-20 border-warning border-opacity-30';
      case 'C': return 'bg-danger bg-opacity-20 border-danger border-opacity-30';
      default: return 'bg-surface-light border-border';
    }
  };

  return (
    <div className="glass-card rounded-lg p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Credit Score</h3>
        <Shield className="w-5 h-5 text-primary" />
      </div>
      
      {loading ? (
        <div className="space-y-4">
          <div className="animate-pulse bg-surface-light h-12 rounded-lg"></div>
          <div className="animate-pulse bg-surface-light h-4 rounded"></div>
          <div className="animate-pulse bg-surface-light h-4 rounded w-3/4"></div>
        </div>
      ) : creditData ? (
        <div className="space-y-4">
          <div className={`flex items-center justify-between p-4 rounded-lg border ${getTierBg(creditData.tier)}`}>
            <div>
              <div className={`text-3xl font-bold ${getTierColor(creditData.tier)}`}>
                {creditData.tier}
              </div>
              <div className="text-sm text-text-secondary">Credit Tier</div>
            </div>
            <div className="text-right">
              <div className="text-xl font-semibold text-text-primary">
                {creditData.score}
              </div>
              <div className="text-sm text-text-secondary">Score</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-text-secondary">Max LTV</div>
              <div className="text-lg font-semibold text-text-primary">
                {(creditData.maxLTV * 100).toFixed(0)}%
              </div>
            </div>
            <div>
              <div className="text-sm text-text-secondary">Interest Rate</div>
              <div className="text-lg font-semibold text-text-primary">
                {creditData.interestRate}%
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <AlertCircle className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <p className="text-text-secondary">Connect wallet to view credit score</p>
        </div>
      )}
    </div>
  );
}

function StatsCard({ title, value, change, icon: Icon, trend }) {
  return (
    <div className="glass-card rounded-lg p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
        <Icon className="w-5 h-5 text-primary" />
      </div>
      
      <div className="space-y-2">
        <div className="text-2xl font-bold text-text-primary">{value}</div>
        {change && (
          <div className={`flex items-center space-x-1 text-sm ${
            trend === 'up' ? 'text-success' : trend === 'down' ? 'text-danger' : 'text-text-secondary'
          }`}>
            {trend === 'up' && <ArrowUp className="w-4 h-4" />}
            {trend === 'down' && <ArrowDown className="w-4 h-4" />}
            <span>{change}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function LoanCard({ loan, onRepay }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-warning';
      case 'repaid': return 'text-success';
      case 'defaulted': return 'text-danger';
      default: return 'text-text-secondary';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'active': return 'bg-warning bg-opacity-20';
      case 'repaid': return 'bg-success bg-opacity-20';
      case 'defaulted': return 'bg-danger bg-opacity-20';
      default: return 'bg-surface-light';
    }
  };

  return (
    <div className="glass-card rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-text-primary">Loan #{loan.id}</h4>
          <p className="text-sm text-text-secondary">
            Borrowed: ${loan.borrowedAmount} USDC
          </p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBg(loan.status)} ${getStatusColor(loan.status)}`}>
          {loan.status.charAt(0).toUpperCase() + loan.status.slice(1)}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-sm text-text-secondary">Collateral</div>
          <div className="font-medium text-text-primary">${loan.collateralAmount} USDC</div>
        </div>
        <div>
          <div className="text-sm text-text-secondary">Interest Rate</div>
          <div className="font-medium text-text-primary">{loan.interestRate}%</div>
        </div>
      </div>
      
      {loan.status === 'active' && (
        <>
          <div className="border-t border-border pt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Repayment Due</span>
              <span className="text-sm font-medium text-text-primary">
                {new Date(loan.repaymentDeadline).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Amount Due</span>
              <span className="font-semibold text-text-primary">
                ${(loan.borrowedAmount * (1 + loan.interestRate / 100)).toFixed(2)} USDC
              </span>
            </div>
          </div>
          
          <button
            onClick={() => onRepay(loan)}
            className="w-full bg-primary hover:bg-primary hover:bg-opacity-80 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
          >
            Repay Loan
          </button>
        </>
      )}
    </div>
  );
}

function BorrowForm({ creditData, onBorrow }) {
  const [collateralAmount, setCollateralAmount] = useState('');
  const [borrowAmount, setBorrowAmount] = useState('');

  const handleCollateralChange = (value) => {
    setCollateralAmount(value);
    if (value && creditData) {
      const maxBorrow = parseFloat(value) * creditData.maxLTV;
      setBorrowAmount(maxBorrow.toFixed(2));
    } else {
      setBorrowAmount('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (collateralAmount && borrowAmount) {
      onBorrow({
        collateralAmount: parseFloat(collateralAmount),
        borrowAmount: parseFloat(borrowAmount),
        interestRate: creditData.interestRate
      });
    }
  };

  return (
    <div className="glass-card rounded-lg p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-6">Create New Loan</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Collateral Amount (USDC)
          </label>
          <input
            type="number"
            value={collateralAmount}
            onChange={(e) => handleCollateralChange(e.target.value)}
            className="w-full px-4 py-3 bg-surface-light border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="100"
            min="1"
            step="0.01"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Borrow Amount (USDC)
          </label>
          <input
            type="number"
            value={borrowAmount}
            readOnly
            className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-text-primary cursor-not-allowed"
            placeholder="140"
          />
          <p className="text-xs text-text-muted mt-1">
            Maximum borrowable based on your {creditData?.tier || 'N/A'} credit tier
          </p>
        </div>
        
        {creditData && (
          <div className="bg-surface-light rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-text-secondary">Interest Rate:</span>
              <span className="text-text-primary font-medium">{creditData.interestRate}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Loan-to-Value:</span>
              <span className="text-text-primary font-medium">{(creditData.maxLTV * 100).toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Credit Tier:</span>
              <span className="text-text-primary font-medium">{creditData.tier}</span>
            </div>
          </div>
        )}
        
        <button
          type="submit"
          disabled={!collateralAmount || !creditData}
          className="w-full bg-primary hover:bg-primary hover:bg-opacity-80 disabled:bg-surface-light disabled:text-text-muted text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
        >
          Create Loan
        </button>
      </form>
    </div>
  );
}

function LenderPoolCard({ pool, onContribute }) {
  const [amount, setAmount] = useState('');

  const handleContribute = (e) => {
    e.preventDefault();
    if (amount) {
      onContribute(pool.id, parseFloat(amount));
      setAmount('');
    }
  };

  return (
    <div className="glass-card rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-text-primary">{pool.name}</h4>
        <div className="text-sm font-medium text-primary">{pool.apy}% APY</div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-sm text-text-secondary">Total Value</div>
          <div className="font-medium text-text-primary">${pool.totalValue.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-sm text-text-secondary">Utilization</div>
          <div className="font-medium text-text-primary">{pool.utilization}%</div>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="text-sm text-text-secondary">Risk Profile: {pool.riskTier}</div>
        <div className="w-full bg-surface-light rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${pool.utilization}%` }}
          ></div>
        </div>
      </div>
      
      <form onSubmit={handleContribute} className="space-y-3">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Amount to contribute"
          min="1"
          step="0.01"
        />
        <button
          type="submit"
          disabled={!amount}
          className="w-full bg-accent hover:bg-accent hover:bg-opacity-80 disabled:bg-surface-light disabled:text-text-muted text-black font-medium py-2 px-4 rounded-lg transition-colors duration-200"
        >
          Contribute
        </button>
      </form>
    </div>
  );
}

function App() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [creditData, setCreditData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loans, setLoans] = useState([]);
  const [lenderPools] = useState([
    {
      id: 1,
      name: 'Grade A Pool',
      riskTier: 'Low Risk',
      apy: 8.5,
      totalValue: 1250000,
      utilization: 75
    },
    {
      id: 2,
      name: 'Grade B Pool',
      riskTier: 'Medium Risk',
      apy: 12.0,
      totalValue: 850000,
      utilization: 60
    },
    {
      id: 3,
      name: 'Grade C Pool',
      riskTier: 'High Risk',
      apy: 18.5,
      totalValue: 450000,
      utilization: 45
    }
  ]);

  // Fetch credit score when wallet connects
  useEffect(() => {
    if (isConnected && address) {
      setLoading(true);
      mockCreditAPI.getCreditScore(address)
        .then(setCreditData)
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setCreditData(null);
    }
  }, [isConnected, address]);

  // Handle network switching
  useEffect(() => {
    if (isConnected && chainId !== 10143) {
      // Auto-switch to Monad Testnet
      switchChain?.({ chainId: 10143 });
    }
  }, [isConnected, chainId, switchChain]);

  const handleBorrow = (loanData) => {
    const newLoan = {
      id: Date.now().toString(),
      borrowerAddress: address,
      collateralAmount: loanData.collateralAmount,
      borrowedAmount: loanData.borrowAmount,
      interestRate: loanData.interestRate,
      repaymentDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'active',
      creditScoreSnapshot: creditData.tier
    };
    
    setLoans(prev => [...prev, newLoan]);
    alert('Loan created successfully!');
  };

  const handleRepayLoan = (loan) => {
    setLoans(prev => 
      prev.map(l => 
        l.id === loan.id 
          ? { ...l, status: 'repaid' }
          : l
      )
    );
    alert('Loan repaid successfully!');
  };

  const handleContributeToPool = (poolId, amount) => {
    alert(`Successfully contributed $${amount} to pool ${poolId}!`);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <StatsCard
                    title="Total Borrowed"
                    value={`$${loans.filter(l => l.status === 'active').reduce((sum, l) => sum + l.borrowedAmount, 0).toLocaleString()}`}
                    icon={DollarSign}
                  />
                  <StatsCard
                    title="Active Loans"
                    value={loans.filter(l => l.status === 'active').length}
                    icon={Clock}
                  />
                  <StatsCard
                    title="Credit Utilization"
                    value={creditData ? `${Math.min(100, (loans.filter(l => l.status === 'active').reduce((sum, l) => sum + l.borrowedAmount, 0) / (creditData.maxLTV * 1000)) * 100).toFixed(1)}%` : '0%'}
                    icon={Target}
                  />
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-text-primary">Active Loans</h3>
                  {loans.filter(l => l.status === 'active').length > 0 ? (
                    <div className="grid gap-4">
                      {loans.filter(l => l.status === 'active').map(loan => (
                        <LoanCard key={loan.id} loan={loan} onRepay={handleRepayLoan} />
                      ))}
                    </div>
                  ) : (
                    <div className="glass-card rounded-lg p-8 text-center">
                      <CheckCircle className="w-12 h-12 text-text-muted mx-auto mb-4" />
                      <p className="text-text-secondary">No active loans</p>
                      <button
                        onClick={() => setActiveSection('borrow')}
                        className="mt-4 bg-primary hover:bg-primary hover:bg-opacity-80 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                      >
                        Create Your First Loan
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <CreditScoreCard creditData={creditData} loading={loading} />
              </div>
            </div>
          </div>
        );
        
      case 'borrow':
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Undercollateralized Borrowing
              </h2>
              <p className="text-text-secondary">
                Leverage your credit score to borrow more than your collateral
              </p>
            </div>
            
            {isConnected ? (
              creditData ? (
                <BorrowForm creditData={creditData} onBorrow={handleBorrow} />
              ) : loading ? (
                <div className="glass-card rounded-lg p-8 text-center">
                  <div className="animate-pulse space-y-4">
                    <div className="bg-surface-light h-4 rounded w-3/4 mx-auto"></div>
                    <div className="bg-surface-light h-4 rounded w-1/2 mx-auto"></div>
                  </div>
                  <p className="text-text-secondary mt-4">Assessing your credit score...</p>
                </div>
              ) : (
                <div className="glass-card rounded-lg p-8 text-center">
                  <AlertCircle className="w-12 h-12 text-text-muted mx-auto mb-4" />
                  <p className="text-text-secondary">Unable to assess credit score</p>
                </div>
              )
            ) : (
              <div className="glass-card rounded-lg p-8 text-center">
                <Shield className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <p className="text-text-secondary mb-4">Connect your wallet to access borrowing</p>
                <ConnectButton />
              </div>
            )}
          </div>
        );
        
      case 'lend':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Lending Pools
              </h2>
              <p className="text-text-secondary">
                Earn yield by contributing to risk-tiered lending pools
              </p>
            </div>
            
            {isConnected ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {lenderPools.map(pool => (
                  <LenderPoolCard 
                    key={pool.id} 
                    pool={pool} 
                    onContribute={handleContributeToPool}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-card rounded-lg p-8 text-center">
                <PiggyBank className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <p className="text-text-secondary mb-4">Connect your wallet to access lending pools</p>
                <ConnectButton />
              </div>
            )}
          </div>
        );
        
      case 'profile':
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Profile & History
              </h2>
              <p className="text-text-secondary">
                View your lending and borrowing history
              </p>
            </div>
            
            {isConnected ? (
              <div className="space-y-6">
                <CreditScoreCard creditData={creditData} loading={loading} />
                
                <div className="glass-card rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Loan History</h3>
                  {loans.length > 0 ? (
                    <div className="space-y-4">
                      {loans.map(loan => (
                        <LoanCard key={loan.id} loan={loan} onRepay={handleRepayLoan} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Clock className="w-12 h-12 text-text-muted mx-auto mb-4" />
                      <p className="text-text-secondary">No loan history yet</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="glass-card rounded-lg p-8 text-center">
                <User className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <p className="text-text-secondary mb-4">Connect your wallet to view profile</p>
                <ConnectButton />
              </div>
            )}
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <Sidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <div className="lg:ml-64">
        <Header setIsMobileOpen={setIsMobileOpen} />
        
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;