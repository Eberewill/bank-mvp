
export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: 'Food' | 'Transport' | 'Shopping' | 'Utilities' | 'Income' | 'Entertainment' | 'Health';
  type: 'debit' | 'credit';
}

export interface AccountSummary {
  balance: number;
  income: number;
  expenses: number;
  currency: string;
}

export interface AIInsight {
  title: string;
  message: string;
  impact: 'positive' | 'neutral' | 'negative';
}
