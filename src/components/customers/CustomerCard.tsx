import { CustomerWithBalance } from '@/types'
import { Card, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight, ChevronRight, Phone } from 'lucide-react'

interface Props {
  customer: CustomerWithBalance
  onAddTransaction: (customerId: string, name: string, type: 'credit' | 'payment') => void
}

export function CustomerCard({ customer, onAddTransaction }: Props) {
  const pending = Number(customer.pending_balance)

  return (
    <Card className="hover:border-primary/50 transition-colors">
      <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <Link href={`/customers/${customer.id}`} className="group flex items-center gap-2 mb-1">
            <h3 className="text-lg font-bold truncate group-hover:text-primary transition-colors">
              {customer.name}
            </h3>
            <ChevronRight className="h-4 w-4 text-muted group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all transform -translate-x-2 group-hover:translate-x-0" />
          </Link>
          <div className="flex items-center gap-3 text-sm text-muted">
            {customer.phone && (
              <span className="flex items-center gap-1">
                <Phone className="h-3 w-3" /> {customer.phone}
              </span>
            )}
            {customer.last_transaction_at && (
              <span className="truncate">
                Last TX: {formatDate(customer.last_transaction_at)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-6 sm:w-1/2 flex-shrink-0">
          <div className="text-left sm:text-right">
            <p className="text-sm text-muted mb-1">Pending Balance</p>
            <div className="flex items-center sm:justify-end gap-2">
              <span className="text-xl font-bold">
                {formatCurrency(pending)}
              </span>
              {pending > 0 && <Badge variant="danger">Due</Badge>}
              {pending < 0 && <Badge variant="success">Advance</Badge>}
              {pending === 0 && <Badge variant="neutral">Settled</Badge>}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button 
              size="sm" 
              variant="danger" 
              className="w-full sm:w-36 pl-2"
              onClick={() => onAddTransaction(customer.id, customer.name, 'credit')}
            >
              <ArrowUpRight className="h-4 w-4 mr-1" /> Add Balance
            </Button>
            <Button 
              size="sm" 
              variant="success" 
              className="w-full sm:w-36 pl-2"
              onClick={() => onAddTransaction(customer.id, customer.name, 'payment')}
            >
              <ArrowDownRight className="h-4 w-4 mr-1" /> Clear Balance
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
