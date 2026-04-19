import { Transaction } from '@/types'
import { Card, CardContent } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { formatCurrency, formatDate } from '@/lib/utils'

export function TransactionList({ transactions }: { transactions: Transaction[] }) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-10 bg-surface border border-border border-dashed rounded-xl">
        <p className="text-muted">No transactions found for this customer.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {transactions.map(t => (
        <Card key={t.id} className="bg-surface/50 overflow-hidden">
          <CardContent className="p-4 flex justify-between items-center">
            <div>
              <p className="font-medium text-foreground">{t.item_name}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted">
                  {formatDate(t.created_at)}
                </span>
                {t.note && (
                  <span className="text-xs text-muted bg-background px-2 py-0.5 rounded-full border border-border mt-0 sm:mt-0 max-w-[150px] sm:max-w-xs truncate inline-block align-bottom">
                    {t.note}
                  </span>
                )}
              </div>
            </div>
            <div className="text-right flex flex-col items-end gap-1.5">
              <span className={`font-bold ${t.type === 'credit' ? 'text-danger' : 'text-success'}`}>
                {t.type === 'payment' ? '-' : '+'}{formatCurrency(t.amount)}
              </span>
              <Badge variant={t.type}>{t.type === 'credit' ? 'Added' : 'Cleared'}</Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
