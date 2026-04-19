interface Customer {
  id: string;
  name: string;
  phone: string | null;
  created_at: string;
}

interface Transaction {
  id: string;
  customer_id: string;
  item_name: string;
  amount: number;
  type: 'credit' | 'payment';
  note: string | null;
  created_at: string;
}

interface CustomerWithBalance extends Customer {
  total_credit: number;
  total_payment: number;
  pending_balance: number;
  last_transaction_at: string | null;
}

interface DashboardStats {
  total_customers: number;
  total_pending: number;
}

interface AnalyticsData {
  total_customers: number;
  total_credit: number;
  total_payments: number;
  total_pending: number;
  top_customers: CustomerWithBalance[];
  monthly_data: MonthlyData[];
}

interface MonthlyData {
  month: string;
  credits: number;
  payments: number;
}

export type { Customer, Transaction, CustomerWithBalance, DashboardStats, AnalyticsData, MonthlyData };
