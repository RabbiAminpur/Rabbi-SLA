
import React, { useState } from 'react';
import { Transaction, MonthlyItem } from '../types';
import { Plus, Trash2, Calendar, Tag, Wallet, ReceiptText, ListFilter } from 'lucide-react';

const CATEGORIES = ['খাবার', 'ভাড়া', 'পরিবহন', 'শপিং', 'বেতন', 'ফ্রিল্যান্সিং', 'শিক্ষা', 'মেডিকেল', 'অন্যান্য'];

const Transactions: React.FC<{ 
  dailyExpenses: Transaction[], 
  monthlyItems: MonthlyItem[],
  onAddDaily: (t: Transaction) => void, 
  onDeleteDaily: (id: string) => void,
  onAddMonthly: (m: MonthlyItem) => void,
  onDeleteMonthly: (id: string) => void
}> = ({ dailyExpenses, monthlyItems, onAddDaily, onDeleteDaily, onAddMonthly, onDeleteMonthly }) => {
  const [activeTab, setActiveTab] = useState<'daily' | 'monthly'>('daily');
  const [showForm, setShowForm] = useState(false);
  
  // Daily Form State
  const [dailyForm, setDailyForm] = useState({
    amount: '',
    category: CATEGORIES[0],
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  // Monthly Form State
  const [monthlyForm, setMonthlyForm] = useState({
    title: '',
    amount: '',
    type: 'INCOME' as 'INCOME' | 'EXPENSE'
  });

  const handleDailySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dailyForm.amount) return;
    onAddDaily({
      id: crypto.randomUUID(),
      amount: parseFloat(dailyForm.amount),
      category: dailyForm.category,
      description: dailyForm.description,
      date: dailyForm.date
    });
    setDailyForm({ amount: '', category: CATEGORIES[0], description: '', date: new Date().toISOString().split('T')[0] });
    setShowForm(false);
  };

  const handleMonthlySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!monthlyForm.amount || !monthlyForm.title) return;
    onAddMonthly({
      id: crypto.randomUUID(),
      title: monthlyForm.title,
      amount: parseFloat(monthlyForm.amount),
      type: monthlyForm.type
    });
    setMonthlyForm({ title: '', amount: '', type: 'INCOME' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button 
            onClick={() => setActiveTab('daily')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'daily' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            প্রতিদিনের খরচ
          </button>
          <button 
            onClick={() => setActiveTab('monthly')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'monthly' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            মাসিক বাজেট
          </button>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl transition-all font-medium"
        >
          {showForm ? 'বন্ধ করুন' : <><Plus size={20} /> নতুন রেকর্ড</>}
        </button>
      </div>

      {showForm && (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl animate-in fade-in slide-in-from-top-4 duration-300">
          {activeTab === 'daily' ? (
            <form onSubmit={handleDailySubmit} className="space-y-4">
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2 text-red-400"><ReceiptText size={20}/> প্রতিদিনের খরচ যোগ করুন</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">টাকার পরিমাণ (৳)</label>
                  <input type="number" required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={dailyForm.amount} onChange={e => setDailyForm({...dailyForm, amount: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">ক্যাটাগরি</label>
                  <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={dailyForm.category} onChange={e => setDailyForm({...dailyForm, category: e.target.value})}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">তারিখ</label>
                  <input type="date" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={dailyForm.date} onChange={e => setDailyForm({...dailyForm, date: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">বিবরণ</label>
                  <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" placeholder="কি বাবদ খরচ?" value={dailyForm.description} onChange={e => setDailyForm({...dailyForm, description: e.target.value})} />
                </div>
              </div>
              <button type="submit" className="w-full bg-emerald-500 py-3 rounded-lg font-bold hover:bg-emerald-600 transition-colors">খরচ হিসেবে সেভ করুন</button>
            </form>
          ) : (
            <form onSubmit={handleMonthlySubmit} className="space-y-4">
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2 text-blue-400"><Wallet size={20}/> মাসিক বাজেট আইটেম</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">আইটেমের নাম</label>
                  <input type="text" required placeholder="উদা: বেতন বা ঘর ভাড়া" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={monthlyForm.title} onChange={e => setMonthlyForm({...monthlyForm, title: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">পরিমাণ (৳)</label>
                  <input type="number" required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={monthlyForm.amount} onChange={e => setMonthlyForm({...monthlyForm, amount: e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-slate-400 mb-1">ধরণ</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="monthlyType" checked={monthlyForm.type === 'INCOME'} onChange={() => setMonthlyForm({...monthlyForm, type: 'INCOME'})} className="accent-emerald-500" />
                      <span className="text-sm">আয় (Income)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="monthlyType" checked={monthlyForm.type === 'EXPENSE'} onChange={() => setMonthlyForm({...monthlyForm, type: 'EXPENSE'})} className="accent-red-500" />
                      <span className="text-sm">এককালীন খরচ (Fixed Expense)</span>
                    </label>
                  </div>
                </div>
              </div>
              <button type="submit" className="w-full bg-emerald-500 py-3 rounded-lg font-bold hover:bg-emerald-600 transition-colors">বাজেটে যোগ করুন</button>
            </form>
          )}
        </div>
      )}

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        {activeTab === 'daily' ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800/50">
                <tr>
                  <th className="text-left p-4 text-slate-400 font-medium">তারিখ</th>
                  <th className="text-left p-4 text-slate-400 font-medium">ক্যাটাগরি</th>
                  <th className="text-left p-4 text-slate-400 font-medium">বিবরণ</th>
                  <th className="text-right p-4 text-slate-400 font-medium">পরিমাণ</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {dailyExpenses.length > 0 ? dailyExpenses.map(t => (
                  <tr key={t.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-4"><div className="flex items-center gap-2"><Calendar size={14} className="text-slate-500" />{t.date}</div></td>
                    <td className="p-4"><span className="flex items-center gap-2"><Tag size={14} className="text-emerald-500" />{t.category}</span></td>
                    <td className="p-4 text-slate-400 text-sm">{t.description || '-'}</td>
                    <td className="p-4 text-right font-bold text-red-400">৳ {t.amount}</td>
                    <td className="p-4 text-right">
                      <button onClick={() => onDeleteDaily(t.id)} className="text-slate-500 hover:text-red-400 p-1"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan={5} className="p-8 text-center text-slate-500 italic">আজ কোনো খরচ রেকর্ড করা হয়নি।</td></tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-4 space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                   <h4 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-2"><TrendingUp size={16} className="text-emerald-500"/> মাসিক আয়</h4>
                   <div className="space-y-2">
                      {monthlyItems.filter(i => i.type === 'INCOME').map(item => (
                        <MonthlyListItem key={item.id} item={item} onDelete={onDeleteMonthly} color="text-emerald-400" />
                      ))}
                      {monthlyItems.filter(i => i.type === 'INCOME').length === 0 && <p className="text-slate-600 text-sm italic">কোনো আয় রেকর্ড নেই</p>}
                   </div>
                </div>
                <div>
                   <h4 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-2"><TrendingDown size={16} className="text-red-500"/> এককালীন নির্দিষ্ট খরচ</h4>
                   <div className="space-y-2">
                      {monthlyItems.filter(i => i.type === 'EXPENSE').map(item => (
                        <MonthlyListItem key={item.id} item={item} onDelete={onDeleteMonthly} color="text-red-400" />
                      ))}
                      {monthlyItems.filter(i => i.type === 'EXPENSE').length === 0 && <p className="text-slate-600 text-sm italic">কোনো এককালীন খরচ নেই</p>}
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

const MonthlyListItem: React.FC<{ item: MonthlyItem, onDelete: (id: string) => void, color: string }> = ({ item, onDelete, color }) => (
  <div className="flex justify-between items-center p-3 bg-slate-800/40 rounded-lg group">
     <div>
        <p className="font-medium text-slate-200">{item.title}</p>
        <p className={`text-sm font-bold ${color}`}>৳ {item.amount}</p>
     </div>
     <button onClick={() => onDelete(item.id)} className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-slate-500 hover:text-red-400">
        <Trash2 size={16} />
     </button>
  </div>
);

const TrendingDown = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
    <polyline points="17 18 23 18 23 12" />
  </svg>
);

const TrendingUp = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

export default Transactions;
