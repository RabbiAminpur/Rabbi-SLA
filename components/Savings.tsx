
import React, { useState } from 'react';
import { SavingGoal } from '../types';
import { Plus, Target, Calendar, CreditCard } from 'lucide-react';

const Savings: React.FC<{ savings: SavingGoal[], onAdd: (s: SavingGoal) => void, onUpdate: (id: string, amount: number) => void }> = ({ savings, onAdd, onUpdate }) => {
  const [showForm, setShowForm] = useState(false);
  const [addAmount, setAddAmount] = useState<{ id: string, amount: string } | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    target: '',
    deadline: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.target) return;
    onAdd({
      id: crypto.randomUUID(),
      title: formData.title,
      targetAmount: parseFloat(formData.target),
      currentAmount: 0,
      deadline: formData.deadline
    });
    setFormData({ title: '', target: '', deadline: '' });
    setShowForm(false);
  };

  const handleUpdate = () => {
    if (addAmount && addAmount.amount) {
      onUpdate(addAmount.id, parseFloat(addAmount.amount));
      setAddAmount(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">সঞ্চয় ও লক্ষ্যসমূহ</h2>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl transition-all font-medium">
          {showForm ? 'বন্ধ করুন' : <><Plus size={20} /> নতুন লক্ষ্য</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">লক্ষ্যের নাম</label>
              <input type="text" required placeholder="উদা: নতুন ল্যাপটপ" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">টাকার পরিমাণ (৳)</label>
              <input type="number" required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={formData.target} onChange={e => setFormData({...formData, target: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">শেষ সময়সীমা</label>
              <input type="date" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="w-full bg-emerald-500 py-3 rounded-lg font-bold hover:bg-emerald-600 transition-colors">লক্ষ্য নির্ধারণ করুন</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {savings.map(s => {
          const progress = Math.min((s.currentAmount / s.targetAmount) * 100, 100);
          return (
            <div key={s.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
                    <Target size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{s.title}</h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar size={12} /> শেষ তারিখ: {s.deadline || 'নির্ধারিত নয়'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                   <p className="text-emerald-400 font-bold">{progress.toFixed(0)}%</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">বর্তমান: ৳ {s.currentAmount}</span>
                  <span className="text-slate-400">লক্ষ্য: ৳ {s.targetAmount}</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button 
                  onClick={() => setAddAmount({ id: s.id, amount: '' })}
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 py-2 rounded-lg text-sm transition-colors"
                >
                  <Plus size={16} /> টাকা জমা করুন
                </button>
              </div>

              {addAmount?.id === s.id && (
                <div className="mt-4 p-4 bg-slate-800 rounded-xl space-y-3 animate-in fade-in zoom-in-95 duration-200">
                  <input 
                    type="number" 
                    placeholder="কত টাকা জমা দিতে চান?"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 outline-none"
                    value={addAmount.amount}
                    onChange={e => setAddAmount({...addAmount, amount: e.target.value})}
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button onClick={handleUpdate} className="flex-1 bg-emerald-500 py-2 rounded-lg text-sm font-bold">যোগ করুন</button>
                    <button onClick={() => setAddAmount(null)} className="px-4 py-2 rounded-lg text-sm bg-slate-700">বাতিল</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {savings.length === 0 && (
          <div className="md:col-span-2 text-center py-20 bg-slate-900/30 rounded-2xl border border-dashed border-slate-800">
             <CreditCard className="mx-auto text-slate-700 mb-4" size={48} />
             <p className="text-slate-500">এখনো কোনো সঞ্চয় লক্ষ্য তৈরি করা হয়নি। একটি নতুন লক্ষ্য নিয়ে শুরু করুন!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Savings;
