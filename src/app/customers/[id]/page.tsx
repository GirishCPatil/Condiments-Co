import { getCustomerById } from '@/services/customers'
import { getTransactionsByCustomer } from '@/services/transactions'
import { notFound } from 'next/navigation'
import { TransactionList } from '@/components/transactions/TransactionList'
import { TransactionForm } from '@/components/transactions/TransactionForm'
import { PDFDownloadBtn } from '@/components/pdf/PDFDownloadBtn'
import { DeleteCustomerBtn } from '@/components/customers/DeleteCustomerBtn'
import { Badge } from '@/components/ui/Badge'
import { formatCurrency, formatDate } from '@/lib/utils'
import { User, Phone, ArrowLeft, History } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function CustomerDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const { id } = resolvedParams

  const customer = await getCustomerById(id)
  
  if (!customer) {
    notFound()
  }

  const transactions = await getTransactionsByCustomer(id)
  const pending = Number(customer.pending_balance)

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-muted hover:text-foreground transition-colors mb-2">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
      </Link>

      <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
        
        {/* Customer Header Info */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <User className="h-8 w-8 text-primary bg-primary/10 p-1.5 rounded-lg" />
                {customer.name}
              </h1>
              <div className="flex flex-col sm:flex-row sm:items-center text-muted gap-2 sm:gap-6 text-sm">
                {customer.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-4 w-4" /> {customer.phone}
                  </span>
                )}
                <span>Added: {formatDate(customer.created_at)}</span>
              </div>
            </div>
            
            <div className="flex flex-col items-start sm:items-end p-4 rounded-xl bg-surface border border-border/50">
              <span className="text-sm text-muted mb-1 font-medium">Pending Balance</span>
              <div className="flex items-center gap-3">
                <span className={`text-3xl font-bold ${pending > 0 ? 'text-danger' : pending < 0 ? 'text-success' : 'text-foreground'}`}>
                  {formatCurrency(pending)}
                </span>
                {pending > 0 && <Badge variant="danger">Due</Badge>}
                {pending < 0 && <Badge variant="success">Advance</Badge>}
                {pending === 0 && <Badge variant="neutral">Settled</Badge>}
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
            <DeleteCustomerBtn id={customer.id} name={customer.name} />
            <PDFDownloadBtn customer={customer} transactions={transactions} type="customer" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 font-semibold text-lg text-foreground border-b border-border pb-2">
            <History className="h-5 w-5 text-primary" />
            Transaction History
            <span className="ml-auto text-sm font-normal text-muted bg-surface px-2 py-0.5 rounded-full border border-border">
              {transactions.length} entries
            </span>
          </div>
          <TransactionList transactions={transactions} />
        </div>
        
        <div className="lg:col-span-1">
          <TransactionForm customerId={customer.id} />
        </div>
      </div>
    </div>
  )
}
