'use client'

import { useState, useEffect } from 'react'
import { CustomerWithBalance } from '@/types'
import { CustomerCard } from './CustomerCard'
import { Input } from '../ui/Input'
import { Search, UserPlus } from 'lucide-react'
import { useDebounce } from '@/hooks/useDebounce'
import { getCustomersWithBalance } from '@/services/customers'
import { Button } from '../ui/Button'
import { AddCustomerModal } from './AddCustomerModal'
import { AddTransactionModal } from '../transactions/AddTransactionModal'

export function CustomerList({ initialCustomers }: { initialCustomers: CustomerWithBalance[] }) {
  const [customers, setCustomers] = useState(initialCustomers)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)
  const [isSearching, setIsSearching] = useState(false)
  
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false)
  const [txModalState, setTxModalState] = useState<{
    isOpen: boolean;
    customerId: string;
    customerName: string;
    type: 'credit' | 'payment';
  }>({
    isOpen: false,
    customerId: '',
    customerName: '',
    type: 'credit'
  })

  useEffect(() => {
    // If the prop updates (due to server action revalidation), update local state
    setCustomers(initialCustomers)
  }, [initialCustomers])

  useEffect(() => {
    const fetchSearched = async () => {
      setIsSearching(true)
      try {
        const results = await getCustomersWithBalance(debouncedSearch)
        setCustomers(results)
      } finally {
        setIsSearching(false)
      }
    }

    // Only fetch if search changed to avoid overriding revalidation updates when search is empty
    if (debouncedSearch !== '') {
      fetchSearched()
    } else {
      setCustomers(initialCustomers)
    }
  }, [debouncedSearch, initialCustomers])

  const openTxModal = (customerId: string, name: string, type: 'credit' | 'payment') => {
    setTxModalState({ isOpen: true, customerId, customerName: name, type })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-card p-4 rounded-xl border border-border shadow-sm">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <Input 
            placeholder="Search customers by name..." 
            className="pl-9 bg-background"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button onClick={() => setIsAddCustomerOpen(true)} className="w-full sm:w-auto">
          <UserPlus className="h-4 w-4 mr-2" /> Add Customer
        </Button>
      </div>

      <div className="space-y-4">
        {isSearching ? (
          <div className="text-center py-10 text-muted animate-pulse">Searching...</div>
        ) : customers.length > 0 ? (
          customers.map(c => (
            <CustomerCard 
              key={c.id} 
              customer={c} 
              onAddTransaction={openTxModal}
            />
          ))
        ) : (
          <div className="text-center py-16 bg-surface border border-border border-dashed rounded-xl">
            <h3 className="text-lg font-medium mb-2 text-foreground">No customers found</h3>
            <p className="text-muted mb-4 max-w-sm mx-auto">
              Start by adding your trusted customers to track their credit and payments.
            </p>
            <Button onClick={() => setIsAddCustomerOpen(true)}>Add First Customer</Button>
          </div>
        )}
      </div>

      <AddCustomerModal 
        isOpen={isAddCustomerOpen} 
        onClose={() => setIsAddCustomerOpen(false)} 
      />
      
      <AddTransactionModal 
        isOpen={txModalState.isOpen}
        onClose={() => setTxModalState(prev => ({ ...prev, isOpen: false }))}
        customerId={txModalState.customerId}
        customerName={txModalState.customerName}
        initialType={txModalState.type}
      />
    </div>
  )
}
