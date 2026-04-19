import { getDashboardStats, getCustomersWithBalance } from "@/services/customers"
import { StatsCards } from "@/components/layout/StatsCards"
import { CustomerList } from "@/components/customers/CustomerList"

// Force dynamic rendering so dashboard is always fresh
export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const [stats, customers] = await Promise.all([
    getDashboardStats(),
    getCustomersWithBalance()
  ])

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Shop Ledger</h1>
        <p className="text-muted">Manage your trusted customers and pending balances.</p>
      </div>

      <StatsCards stats={stats} />

      <CustomerList initialCustomers={customers} />
    </div>
  )
}
