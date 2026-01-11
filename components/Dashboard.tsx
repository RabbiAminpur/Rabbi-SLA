
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, PieChart, Pie 
} from 'recharts';
import { AppState, LoanType } from '../types';
import { Wallet, TrendingUp, TrendingDown, Landmark } from 'lucide-react';

const Dashboard: React.FC<{ state: AppState }> = ({ state }) => {
  const totalMonthlyIncome = state.monthlyItems
    .filter(i => i.type === 'INCOME')
    .reduce((acc, curr) => acc + curr.amount, 0);
    
  const totalMonthlyFixedExpense = state.monthlyItems
    .filter(i => i.type === 'EXPENSE')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalDailyExpense = state.dailyExpenses
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = totalMonthlyFixedExpense + totalDailyExpense;
  const balance = totalMonthlyIncome - totalExpense;

  const totalLoansTaken = state.loans
    .filter(l => l.type === LoanType.TAKEN && l.status === 'PENDING')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalLoansGiven = state.loans
    .filter(l => l.type === LoanType.GIVEN && l.status === 'PENDING')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const savingsTotal = state.savings.reduce((acc, curr) => acc + curr.currentAmount, 0);

  // Group daily expenses by date
  const recentDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const chartData = recentDays.map(date => ({
    name: date.split('-').slice(2).join('/'),
    expense: state.dailyExpenses
      .filter(t => t.date === date)
      .reduce((acc, curr) => acc + curr.amount, 0),
  }));

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="বর্তমান ব্যালেন্স" value={balance} icon={<Wallet className="text-emerald-500" />} color="border-emerald-500/20" />
        <StatCard title="মাসিক আয়" value={totalMonthlyIncome} icon={<TrendingUp className="text-blue-500" />} color="border-blue-500/20" />
        <StatCard title="মোট খরচ" value={totalExpense} icon={<TrendingDown className="text-red-500" />} color="border-red-500/20" />
        <StatCard title="মোট সঞ্চয়" value={savingsTotal} icon={<Landmark className="text-amber-500" />} color="border-amber-500/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-6">প্রতিদিনের খরচ চিত্র (৭ দিন)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-4">মাসিক বাজেট সংক্ষেপ</h3>
          <div className="space-y-4">
             <div className="flex justify-between items-center p-3 bg-slate-800/40 rounded-lg">
                <span className="text-slate-400">মোট মাসিক আয়</span>
                <span className="font-bold text-emerald-400">৳ {totalMonthlyIncome}</span>
             </div>
             <div className="flex justify-between items-center p-3 bg-slate-800/40 rounded-lg">
                <span className="text-slate-400">মাসিক এককালীন খরচ</span>
                <span className="font-bold text-red-400">৳ {totalMonthlyFixedExpense}</span>
             </div>
             <div className="flex justify-between items-center p-3 bg-slate-800/40 rounded-lg">
                <span className="text-slate-400">প্রতিদিনের মোট খরচ</span>
                <span className="font-bold text-red-400">৳ {totalDailyExpense}</span>
             </div>
             <div className="pt-4 border-t border-slate-800">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">অবশিষ্ট বাজেট</span>
                  <span className={`text-xl font-bold ${balance >= 0 ? 'text-emerald-400' : 'text-red-500'}`}>৳ {balance}</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: number, icon: React.ReactNode, color: string }> = ({ title, value, icon, color }) => (
  <div className={`bg-slate-900/50 p-6 rounded-2xl border ${color} hover:bg-slate-900 transition-colors`}>
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-slate-800 rounded-lg">{icon}</div>
    </div>
    <p className="text-slate-400 text-sm font-medium">{title}</p>
    <p className="text-2xl font-bold mt-1">৳ {value.toLocaleString()}</p>
  </div>
);

export default Dashboard;
