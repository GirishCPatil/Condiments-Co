'use client'

import { useState } from 'react'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Button } from '../ui/Button'
import { createTransaction } from '@/services/transactions'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'

export function TransactionForm({ customerId }: { customerId: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = e.currentTarget
    const formData = new FormData(form)
    formData.append('customer_id', customerId)
    
    try {
      await createTransaction(formData)
      form.reset()
    } catch (err: any) {
      setError(err.message || 'Failed to create transaction')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Add Entry</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-danger bg-danger/10 p-3 rounded-md">{error}</div>}
          
          <div className="grid grid-cols-2 gap-4">
            <Select 
              name="type" 
              label="Type"
              options={[
                { value: 'credit', label: 'Add Balance' },
                { value: 'payment', label: 'Clear Balance' }
              ]}
              disabled={loading}
            />
            <Input 
              name="amount" 
              label="Amount (₹)" 
              type="number" 
              step="0.01" 
              min="0.01"
              required 
              disabled={loading}
            />
          </div>
          
          <Input 
            name="item_name" 
            label="Description (Optional)" 
            placeholder="e.g. Rice 5kg" 
            disabled={loading}
          />
          
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Saving...' : 'Save Entry'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
