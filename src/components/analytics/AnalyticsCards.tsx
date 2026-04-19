import { Card, CardContent } from "@/components/ui/Card"
import { Users, Wallet, TrendingUp, TrendingDown } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { AnalyticsData } from "@/types"

export function AnalyticsCards({ data }: { data: AnalyticsData }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
      <Card className="bg-gradient-to-br from-surface to-surface/50 border-t-4 border-t-primary">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted">Total Customers</p>
            <Users className="h-4 w-4 text-primary" />
          </div>
          <h3 className="text-2xl font-bold">{data.total_customers}</h3>
        </CardContent>
      </Card>
      
      <Card className="bg-gradient-to-br from-surface to-surface/50 border-t-4 border-t-danger">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted">Total Credit Given</p>
            <TrendingUp className="h-4 w-4 text-danger" />
          </div>
          <h3 className="text-2xl font-bold">{formatCurrency(data.total_credit)}</h3>
        </CardContent>
      </Card>
      
      <Card className="bg-gradient-to-br from-surface to-surface/50 border-t-4 border-t-success">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted">Total Payments</p>
            <TrendingDown className="h-4 w-4 text-success" />
          </div>
          <h3 className="text-2xl font-bold">{formatCurrency(data.total_payments)}</h3>
        </CardContent>
      </Card>
      
      <Card className="bg-gradient-to-br from-surface to-surface/50 border-t-4 border-t-warning text-foreground">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted">Total Pending</p>
            <Wallet className="h-4 w-4 text-warning" />
          </div>
          <h3 className="text-2xl font-bold">{formatCurrency(data.total_pending)}</h3>
        </CardContent>
      </Card>
    </div>
  )
}
