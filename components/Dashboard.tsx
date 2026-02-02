
import React, { useEffect, useState } from 'react';
import { Transaction, AccountSummary, AIInsight } from '../types';
import { getFinancialInsights } from '../services/geminiService';
import SendMoneyModal from './SendMoneyModal';

interface Props {
  summary: AccountSummary;
  transactions: Transaction[];
  onSendMoney: (tx: Omit<Transaction, 'id' | 'date'>) => void;
}

const Dashboard: React.FC<Props> = ({ summary, transactions, onSendMoney }) => {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    async function fetchInsights() {
      setLoadingInsights(true);
      const data = await getFinancialInsights(transactions);
      setInsights(data);
      setLoadingInsights(false);
    }
    fetchInsights();
  }, [transactions]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Welcome back, Alex!</h2>
          <p className="text-slate-500">Here's what's happening with your accounts today.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-colors"
        >
          Send Money
        </button>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1">Total Balance</p>
          <p className="text-3xl font-bold text-slate-900">{summary.currency}{summary.balance.toLocaleString()}</p>
          <div className="mt-4 flex items-center gap-2 text-emerald-600 text-sm font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
            </svg>
            <span>+2.4% from last month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1">Monthly Income</p>
          <p className="text-3xl font-bold text-slate-900">{summary.currency}{summary.income.toLocaleString()}</p>
          <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-4/5"></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1">Monthly Expenses</p>
          <p className="text-3xl font-bold text-slate-900">{summary.currency}{summary.expenses.toLocaleString()}</p>
          <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-rose-500 w-[30%]"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Transactions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
            <button className="text-indigo-600 text-sm font-semibold hover:underline">View All</button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-50">
              {transactions.slice(0, 5).map((t) => (
                <div key={t.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      t.amount < 0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
                    }`}>
                      {t.category === 'Shopping' && '🛒'}
                      {t.category === 'Food' && '🍔'}
                      {t.category === 'Income' && '💰'}
                      {t.category === 'Transport' && '🚗'}
                      {t.category === 'Entertainment' && '🎮'}
                      {t.category === 'Utilities' && '⚡'}
                      {t.category === 'Health' && '🏥'}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{t.description}</p>
                      <p className="text-xs text-slate-500">{t.date} • {t.category}</p>
                    </div>
                  </div>
                  <p className={`font-bold ${t.amount < 0 ? 'text-slate-800' : 'text-emerald-600'}`}>
                    {t.amount < 0 ? '-' : '+'}{summary.currency}{Math.abs(t.amount).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-indigo-600">✨</span>
            <h3 className="text-lg font-bold text-slate-800">Smart Insights</h3>
          </div>
          <div className="space-y-3">
            {loadingInsights ? (
              [1, 2, 3].map(i => (
                <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 animate-pulse">
                  <div className="h-4 bg-slate-100 rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-slate-50 rounded w-full"></div>
                </div>
              ))
            ) : (
              insights.map((insight, idx) => (
                <div key={idx} className={`p-4 rounded-xl border ${
                  insight.impact === 'positive' ? 'bg-emerald-50 border-emerald-100' : 
                  insight.impact === 'negative' ? 'bg-rose-50 border-rose-100' : 
                  'bg-indigo-50 border-indigo-100'
                }`}>
                  <h4 className="font-bold text-slate-800 text-sm mb-1">{insight.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{insight.message}</p>
                </div>
              ))
            )}
            {!loadingInsights && insights.length === 0 && (
              <p className="text-slate-400 text-sm italic text-center py-8">No specific insights at the moment. Keep spending to see AI analysis!</p>
            )}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <SendMoneyModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSubmit={(tx) => {
            onSendMoney(tx);
            setIsModalOpen(false);
          }}
          maxBalance={summary.balance}
        />
      )}
    </div>
  );
};

export default Dashboard;
