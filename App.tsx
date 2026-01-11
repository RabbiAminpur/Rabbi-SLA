
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ArrowDownLeft, 
  HandCoins, 
  Target, 
  CalendarDays, 
  Menu, 
  Sparkles
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Loans from './components/Loans';
import Savings from './components/Savings';
import AIAdvisor from './components/AIAdvisor';
import { AppState, Transaction, MonthlyItem, Loan, SavingGoal } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('sanchay_data_v2');
    return saved ? JSON.parse(saved) : { dailyExpenses: [], monthlyItems: [], loans: [], savings: [] };
  });

  const [isSidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('sanchay_data_v2', JSON.stringify(state));
  }, [state]);

  const addDailyExpense = (t: Transaction) => {
    setState(prev => ({ ...prev, dailyExpenses: [t, ...prev.dailyExpenses] }));
  };

  const deleteDailyExpense = (id: string) => {
    setState(prev => ({ ...prev, dailyExpenses: prev.dailyExpenses.filter(t => t.id !== id) }));
  };

  const addMonthlyItem = (item: MonthlyItem) => {
    setState(prev => ({ ...prev, monthlyItems: [...prev.monthlyItems, item] }));
  };

  const deleteMonthlyItem = (id: string) => {
    setState(prev => ({ ...prev, monthlyItems: prev.monthlyItems.filter(i => i.id !== id) }));
  };

  const addLoan = (l: Loan) => {
    setState(prev => ({ ...prev, loans: [l, ...prev.loans] }));
  };

  const updateLoanStatus = (id: string, status: 'PENDING' | 'PAID') => {
    setState(prev => ({
      ...prev,
      loans: prev.loans.map(l => l.id === id ? { ...l, status } : l)
    }));
  };

  const addSaving = (s: SavingGoal) => {
    setState(prev => ({ ...prev, savings: [s, ...prev.savings] }));
  };

  const updateSaving = (id: string, amount: number) => {
    setState(prev => ({
      ...prev,
      savings: prev.savings.map(s => s.id === id ? { ...s, currentAmount: s.currentAmount + amount } : s)
    }));
  };

  const calculateBalance = () => {
    const income = state.monthlyItems.filter(i => i.type === 'INCOME').reduce((acc, curr) => acc + curr.amount, 0);
    const monthlyExp = state.monthlyItems.filter(i => i.type === 'EXPENSE').reduce((acc, curr) => acc + curr.amount, 0);
    const dailyExp = state.dailyExpenses.reduce((acc, curr) => acc + curr.amount, 0);
    return income - (monthlyExp + dailyExp);
  };

  return (
    <HashRouter>
      <div className="flex min-h-screen bg-slate-950 text-slate-100">
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        <aside className={`
          fixed inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 z-50
          lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="p-6 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">স</div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">সঞ্চয়</h1>
            </div>

            <nav className="flex-1 space-y-2">
              <SidebarItem to="/" icon={<LayoutDashboard size={20} />} label="ড্যাশবোর্ড" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/transactions" icon={<CalendarDays size={20} />} label="লেনদেন ও বাজেট" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/loans" icon={<HandCoins size={20} />} label="ঋণ ও ধার" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/savings" icon={<Target size={20} />} label="সঞ্চয় ও লক্ষ্য" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/ai-advisor" icon={<Sparkles size={20} />} label="এআই পরামর্শক" onClick={() => setSidebarOpen(false)} />
            </nav>
          </div>
        </aside>

        <main className="flex-1 lg:ml-64 min-h-screen">
          <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4 flex items-center justify-between">
            <button className="lg:hidden p-2 text-slate-400 hover:text-white" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="flex-1 lg:flex-none">
              <h2 className="text-lg font-semibold ml-4 lg:ml-0">আমার অর্থায়ন</h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:block">
                <span className="text-sm text-slate-400">ব্যালেন্স: <span className="text-emerald-400 font-bold">৳ {calculateBalance()}</span></span>
              </div>
            </div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard state={state} />} />
              <Route path="/transactions" element={
                <Transactions 
                  dailyExpenses={state.dailyExpenses} 
                  monthlyItems={state.monthlyItems} 
                  onAddDaily={addDailyExpense} 
                  onDeleteDaily={deleteDailyExpense}
                  onAddMonthly={addMonthlyItem}
                  onDeleteMonthly={deleteMonthlyItem}
                />
              } />
              <Route path="/loans" element={<Loans loans={state.loans} onAdd={addLoan} onUpdate={updateLoanStatus} />} />
              <Route path="/savings" element={<Savings savings={state.savings} onAdd={addSaving} onUpdate={updateSaving} />} />
              <Route path="/ai-advisor" element={<AIAdvisor state={state} />} />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
};

const SidebarItem: React.FC<{ to: string, icon: React.ReactNode, label: string, onClick: () => void }> = ({ to, icon, label, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} onClick={onClick} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}>
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
};

export default App;
