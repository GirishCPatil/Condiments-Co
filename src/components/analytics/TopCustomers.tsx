import { CustomerWithBalance } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card"
import { Badge } from "../ui/Badge"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"

export function TopCustomers({ customers }: { customers: CustomerWithBalance[] }) {
  if (customers.length === 0) {
    return null
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Top Pending Balances</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {customers.map((c, i) => {
          const pending = Number(c.pending_balance)
          if (pending <= 0) return null

          return (
            <Link 
              key={c.id} 
              href={`/customers/${c.id}`}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-surface/50 transition-colors border border-transparent hover:border-border"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{c.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-danger">{formatCurrency(pending)}</p>
              </div>
            </Link>
          )
        })}
      </CardContent>
    </Card>
  )
}
