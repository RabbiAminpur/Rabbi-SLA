
import React, { useState } from 'react';
import { Loan, LoanType } from '../types';
import { Plus, CheckCircle, Clock, User, DollarSign } from 'lucide-react';

const Loans: React.FC<{ loans: Loan[], onAdd: (l: Loan) => void, onUpdate: (id: string, status: 'PENDING' | 'PAID') => void }> = ({ loans, onAdd, onUpdate }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    person: '',
    amount: '',
    type: LoanType.TAKEN,
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.person) return;

    onAdd({
      id: crypto.randomUUID(),
      person: formData.person,
      amount: parseFloat(formData.amount),
      type: formData.type,
      date: formData.date,
      status: 'PENDING'
    });

    setFormData({ person: '', amount: '', type: LoanType.TAKEN, date: new Date().toISOString().split('T')[0] });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">ঋণ ও ধারের হিসাব</h2>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl transition-all font-medium">
          {showForm ? 'বন্ধ করুন' : <><Plus size={20} /> নতুন ঋণ যোগ করুন</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">ব্যক্তির নাম</label>
              <input type="text" required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={formData.person} onChange={e => setFormData({...formData, person: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">পরিমাণ (৳)</label>
              <input type="number" required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">ঋণের ধরণ</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as LoanType})}>
                <option value={LoanType.TAKEN}>ধারে নিয়েছি (Debtor)</option>
                <option value={LoanType.GIVEN}>ধার দিয়েছি (Creditor)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">তারিখ</label>
              <input type="date" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="w-full bg-emerald-500 py-3 rounded-lg font-bold hover:bg-emerald-600 transition-colors">যোগ করুন</button>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-4 text-emerald-400 flex items-center gap-2">
            <CheckCircle size={20} /> পরিশোধিত ঋণ
          </h3>
          <div className="space-y-3">
            {loans.filter(l => l.status === 'PAID').map(l => (
              <LoanItem key={l.id} loan={l} onUpdate={onUpdate} />
            ))}
            {loans.filter(l => l.status === 'PAID').length === 0 && <p className="text-slate-500 text-sm">কোনো রেকর্ড নেই</p>}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-amber-400 flex items-center gap-2">
            <Clock size={20} /> বকেয়া ঋণ
          </h3>
          <div className="space-y-3">
            {loans.filter(l => l.status === 'PENDING').map(l => (
              <LoanItem key={l.id} loan={l} onUpdate={onUpdate} />
            ))}
            {loans.filter(l => l.status === 'PENDING').length === 0 && <p className="text-slate-500 text-sm">সব ঋণ পরিশোধিত</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

const LoanItem: React.FC<{ loan: Loan, onUpdate: (id: string, status: 'PENDING' | 'PAID') => void }> = ({ loan, onUpdate }) => (
  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between group">
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-lg ${loan.type === LoanType.GIVEN ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
        <User size={20} />
      </div>
      <div>
        <p className="font-bold">{loan.person}</p>
        <p className="text-xs text-slate-400">{loan.date} • {loan.type === LoanType.GIVEN ? 'আমি ধার দিয়েছি' : 'আমি নিয়েছি'}</p>
      </div>
    </div>
    <div className="text-right flex items-center gap-4">
      <div>
        <p className={`font-bold ${loan.type === LoanType.GIVEN ? 'text-emerald-400' : 'text-red-400'}`}>৳ {loan.amount}</p>
      </div>
      {loan.status === 'PENDING' && (
        <button 
          onClick={() => onUpdate(loan.id, 'PAID')}
          className="bg-slate-800 p-2 rounded-lg hover:bg-emerald-500/20 hover:text-emerald-400 transition-colors"
          title="পরিশোধিত হিসেবে মার্ক করুন"
        >
          <CheckCircle size={18} />
        </button>
      )}
    </div>
  </div>
);

export default Loans;
