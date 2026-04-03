
import { TrendingUp, AlertCircle, DollarSign, Activity } from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';

export default function InsightsSection() {
  const { transactions, getTransactionsByCategory } = useFinance();

  // Get highest spending category
  const categoryData = getTransactionsByCategory();
  const highestCategory = Object.entries(categoryData).sort(([, a], [, b]) => b - a)[0];

  // Calculate monthly average
  const monthlyAverage =
    transactions.length > 0
      ? transactions.reduce((acc, t) => acc + t.amount, 0) / Math.ceil(transactions.length / 30)
      : 0;

  // Count transactions
  const transactionCount = transactions.length;

  // Average transaction
  const avgTransaction = transactionCount > 0 ? transactions.reduce((acc, t) => acc + t.amount, 0) / transactionCount : 0;

  const insights = [
    {
      title: 'Highest Spending Category',
      value: highestCategory ? `${highestCategory[0]}` : 'N/A',
      subtitle: highestCategory ? `$${highestCategory[1].toFixed(2)}` : 'No expenses yet',
      icon: TrendingUp,
      color: 'text-red-600',
    },
    {
      title: 'Monthly Average',
      value: `$${monthlyAverage.toFixed(2)}`,
      subtitle: 'Based on all transactions',
      icon: DollarSign,
      color: 'text-blue-600',
    },
    {
      title: 'Transaction Count',
      value: transactionCount.toString(),
      subtitle: `Avg: $${avgTransaction.toFixed(2)} per transaction`,
      icon: Activity,
      color: 'text-green-600',
    },
    {
      title: 'Financial Health',
      value: 'Good',
      subtitle: 'Your spending is balanced',
      icon: AlertCircle,
      color: 'text-amber-600',
    },
  ];

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <h3 className="text-lg font-semibold text-foreground mb-6">Financial Insights</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {insights.map((insight) => {
          const Icon = insight.icon;
          return (
            <div
              key={insight.title}
              className="p-4 rounded-lg bg-secondary border border-border hover:border-accent transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-sm font-medium text-muted-foreground">{insight.title}</h4>
                <Icon className={`w-5 h-5 ${insight.color}`} />
              </div>
              <p className="text-xl font-bold text-foreground mb-1 text-balance">{insight.value}</p>
              <p className="text-xs text-muted-foreground">{insight.subtitle}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
