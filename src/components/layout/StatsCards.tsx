import { Card, CardContent } from "@/components/ui/Card"
import { Users, Wallet } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { DashboardStats } from "@/types"

export function StatsCards({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
      <Card className="bg-gradient-to-br from-surface to-surface/50 border-l-4 border-l-primary">
        <CardContent className="p-6 flex flex-row items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-lg">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted">Total Customers</p>
            <h3 className="text-2xl font-bold">{stats.total_customers}</h3>
          </div>
        </CardContent>
      </Card>
      
      <Card className="bg-gradient-to-br from-surface to-surface/50 border-l-4 border-l-danger">
        <CardContent className="p-6 flex flex-row items-center gap-4">
          <div className="p-3 bg-danger/10 text-danger rounded-lg">
            <Wallet className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted">Total Pending Credit</p>
            <h3 className="text-2xl font-bold">{formatCurrency(stats.total_pending)}</h3>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
