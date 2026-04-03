
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';

export default function SummaryCards() {
  const { transactions } = useFinance();

  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;

  const cards = [
    {
      title: 'Total Balance',
      value: `$${balance.toFixed(2)}`,
      icon: Wallet,
      color: 'bg-blue-500',
      trend: balance > 0 ? 'up' : 'down',
    },
    {
      title: 'Total Income',
      value: `$${income.toFixed(2)}`,
      icon: TrendingUp,
      color: 'bg-green-500',
      trend: 'up',
    },
    {
      title: 'Total Expenses',
      value: `$${expenses.toFixed(2)}`,
      icon: TrendingDown,
      color: 'bg-red-500',
      trend: 'down',
    },
    {
      title: 'Savings Rate',
      value: `${((balance / income) * 100).toFixed(1)}%`,
      icon: PiggyBank,
      color: 'bg-amber-500',
      trend: 'up',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.title} className="bg-card rounded-lg p-6 border border-border hover:border-accent transition-colors">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-sm font-medium text-muted-foreground">{card.title}</h3>
              <div className={`${card.color} p-2 rounded-lg`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="mb-4">
              <p className="text-2xl font-bold text-foreground text-balance">{card.value}</p>
            </div>
            <div className="flex items-center gap-1 text-xs">
              {card.trend === 'up' ? (
                <span className="text-green-600">↑ Positive trend</span>
              ) : (
                <span className="text-red-600">↓ Needs attention</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
