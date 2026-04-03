'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import SummaryCards from './SummaryCards';
import BalanceChart from './BalanceChart';
import SpendingBreakdown from './SpendingBreakdown';
import TransactionsTable from './TransactionsTable';
import InsightsSection from './InsightsSection';

export default function DashboardLayout() {
  const [role, setRole] = useState('viewer');

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header role={role} setRole={setRole} />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <SummaryCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BalanceChart />
              <SpendingBreakdown />
            </div>
            <TransactionsTable role={role} />
            <InsightsSection />
          </div>
        </main>
      </div>
    </div>
  );
}
