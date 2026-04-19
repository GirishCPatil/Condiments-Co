'use client'

import { useState, useEffect } from 'react'
import { PDFDownloadLink } from '@react-pdf/renderer'
import { CustomerLedgerDocument } from './LedgerReport'
import { CustomerWithBalance, Transaction } from '@/types'
import { Button } from '../ui/Button'
import { Download } from 'lucide-react'

// Due to react-pdf issue with SSR, we suppress hydration mismatch
export function PDFDownloadBtn({ customer, transactions, type }: { 
  customer: CustomerWithBalance, 
  transactions: Transaction[],
  type: 'customer' | 'all'
}) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return <Button variant="outline" disabled><Download className="h-4 w-4 mr-2" /> Loading PDF...</Button>

  return (
    <PDFDownloadLink 
      document={<CustomerLedgerDocument customer={customer} transactions={transactions} />} 
      fileName={`${customer.name.replace(/\s+/g, '_')}_Ledger.pdf`}
    >
      {/* @ts-ignore */}
      {({ blob, url, loading, error }) => (
        <Button variant="outline" disabled={loading}>
          <Download className="h-4 w-4 mr-2" />
          {loading ? 'Preparing Document...' : 'Download PDF Report'}
        </Button>
      )}
    </PDFDownloadLink>
  )
}

export default PDFDownloadBtn;
