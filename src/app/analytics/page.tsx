import { getAnalyticsData } from "@/services/transactions"
import { AnalyticsCards } from "@/components/analytics/AnalyticsCards"
import { MonthlyChart } from "@/components/analytics/MonthlyChart"
import { TopCustomers } from "@/components/analytics/TopCustomers"
import { BarChart3 } from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function AnalyticsPage() {
  const data = await getAnalyticsData()

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <BarChart3 className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Shop Analytics</h1>
          <p className="text-muted">Overview of your shop's credit flow and top customers.</p>
        </div>
      </div>

      <AnalyticsCards data={data} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[400px]">
          <MonthlyChart data={data.monthly_data} />
        </div>
        <div className="lg:col-span-1">
          <TopCustomers customers={data.top_customers} />
        </div>
      </div>
    </div>
  )
}
