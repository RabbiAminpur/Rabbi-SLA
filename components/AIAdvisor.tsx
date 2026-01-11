
import React, { useState } from 'react';
import { Sparkles, Loader2, MessageSquare, BrainCircuit } from 'lucide-react';
import { getFinancialAdvice } from '../services/geminiService';
import { AppState } from '../types';

const AIAdvisor: React.FC<{ state: AppState }> = ({ state }) => {
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);

  const handleGetAdvice = async () => {
    setLoading(true);
    const result = await getFinancialAdvice(state);
    setAdvice(result || "পরামর্শ পাওয়া যায়নি।");
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <BrainCircuit className="text-white" size={32} />
            </div>
            <h2 className="text-3xl font-bold text-white">এআই ফিন্যান্সিয়াল কোচ</h2>
          </div>
          <p className="text-emerald-100/90 text-lg mb-6 max-w-2xl">
            আপনার সঞ্চয়, ব্যয় এবং ঋণের ডাটা বিশ্লেষণ করে জেমিনি এআই আপনাকে দিচ্ছে কাস্টমাইজড অর্থনৈতিক পরিকল্পনা।
          </p>
          <button 
            onClick={handleGetAdvice}
            disabled={loading}
            className="bg-white text-emerald-700 font-bold py-4 px-8 rounded-2xl shadow-lg hover:bg-emerald-50 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
            আমার প্রোফাইল বিশ্লেষণ করুন
          </button>
        </div>
        
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-400/20 rounded-full -ml-10 -mb-10 blur-3xl"></div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 min-h-[300px] flex flex-col">
        {advice ? (
          <div className="prose prose-invert max-w-none animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-6 text-emerald-400 font-bold border-b border-slate-800 pb-4">
              <MessageSquare size={20} />
              এআই এর পরামর্শ
            </div>
            <div className="text-slate-300 leading-relaxed space-y-4 whitespace-pre-wrap">
              {advice.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-10">
            <div className="p-4 bg-slate-800 rounded-full text-slate-600">
              <Sparkles size={48} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-400">আপনার ডাটা প্রস্তুত</h3>
              <p className="text-slate-500 max-w-xs mx-auto">উপরের বাটনে ক্লিক করলে আপনার লেনদেন ও সঞ্চয়সমূহ বিশ্লেষণ করে আমরা রিপোর্ট দেবো।</p>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
          <h4 className="font-bold text-slate-200 mb-2">গোপনীয়তা সুরক্ষা</h4>
          <p className="text-sm text-slate-400">আপনার সমস্ত আর্থিক ডাটা লোকাল স্টোরেজে থাকে, আমরা শুধুমাত্র বিশ্লেষণের জন্য প্রয়োজনীয় অংশটুকু এআই মডেলে পাঠাই।</p>
        </div>
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
          <h4 className="font-bold text-slate-200 mb-2">সঠিক পরামর্শের জন্য</h4>
          <p className="text-sm text-slate-400">ভালো ফলাফলের জন্য নিয়মিত আপনার সব আয় এবং ব্যয় রেকর্ড করুন। যত বেশি ডাটা থাকবে, এআই তত ভালো পরামর্শ দিতে পারবে।</p>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
