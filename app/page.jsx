import { FinanceProvider } from '@/context/FinanceContext';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

export default function Home() {
  return (
    <FinanceProvider>
      <DashboardLayout />
    </FinanceProvider>
  );
}
