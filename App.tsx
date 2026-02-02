
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Transaction, AccountSummary } from './types';
import { MOCK_TRANSACTIONS, ICONS } from './constants';
import Dashboard from './components/Dashboard';
import TransactionsPage from './components/TransactionsPage';
import Analytics from './components/Analytics';
import AIAgent from './components/AIAgent';

const Sidebar = () => {
  const location = useLocation();
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: ICONS.Dashboard },
    { name: 'Transactions', path: '/transactions', icon: ICONS.Transactions },
    { name: 'Analytics', path: '/analytics', icon: ICONS.Analytics },
    { name: 'AI Advisor', path: '/ai', icon: ICONS.AIAgent },
  ];

  return (
    <div className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 hidden md:flex">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
        <h1 className="text-xl font-bold text-slate-800">AuraBank</h1>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive 
                  ? 'bg-indigo-50 text-indigo-600 font-semibold' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Icon />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl">
          <img src="https://picsum.photos/40/40" className="w-10 h-10 rounded-full border border-white shadow-sm" alt="User" />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-slate-800 truncate">Alex Chen</p>
            <p className="text-xs text-slate-500 truncate">Premium Member</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const MobileNav = () => {
  const location = useLocation();
  const menuItems = [
    { path: '/', icon: ICONS.Dashboard },
    { path: '/transactions', icon: ICONS.Transactions },
    { path: '/analytics', icon: ICONS.Analytics },
    { path: '/ai', icon: ICONS.AIAgent },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-50">
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`p-2 rounded-lg ${isActive ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400'}`}
          >
            <Icon />
          </Link>
        );
      })}
    </div>
  );
};

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [summary, setSummary] = useState<AccountSummary>({
    balance: 12450.85,
    income: 4500.00,
    expenses: 1845.20,
    currency: '$',
  });

  const handleAddTransaction = (newTx: Omit<Transaction, 'id' | 'date'>) => {
    const transaction: Transaction = {
      ...newTx,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
    };

    setTransactions([transaction, ...transactions]);
    
    setSummary(prev => {
      const isDebit = transaction.amount < 0;
      return {
        ...prev,
        balance: prev.balance + transaction.amount,
        expenses: isDebit ? prev.expenses + Math.abs(transaction.amount) : prev.expenses,
        income: !isDebit ? prev.income + transaction.amount : prev.income,
      };
    });
  };

  return (
    <HashRouter>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8 pb-24 md:pb-8 bg-[#f8fafc]">
          <Routes>
            <Route path="/" element={<Dashboard summary={summary} transactions={transactions} onSendMoney={handleAddTransaction} />} />
            <Route path="/transactions" element={<TransactionsPage transactions={transactions} />} />
            <Route path="/analytics" element={<Analytics transactions={transactions} />} />
            <Route path="/ai" element={<AIAgent transactions={transactions} />} />
          </Routes>
        </main>
        <MobileNav />
      </div>
    </HashRouter>
  );
};

export default App;
