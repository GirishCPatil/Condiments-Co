'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { createTransaction } from '@/services/transactions'

interface Props {
  isOpen: boolean
  onClose: () => void
  customerId: string
  customerName: string
  initialType?: 'credit' | 'payment'
}

export function AddTransactionModal({ isOpen, onClose, customerId, customerName, initialType = 'credit' }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    try {
      const formData = new FormData(e.currentTarget)
      formData.append('customer_id', customerId)
      formData.append('type', initialType) // Enforce the type triggered by the button
      
      await createTransaction(formData)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Failed to add transaction')
    } finally {
      setLoading(false)
    }
  }

  const isCredit = initialType === 'credit'
  const title = isCredit ? `Add Balance manually for ${customerName}` : `Clear Balance for ${customerName}`

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="text-sm text-danger bg-danger/10 p-3 rounded-md">{error}</div>}
        
        <Input 
          autoFocus
          name="amount" 
          label="Amount (₹)" 
          type="number"
          step="0.01"
          min="0.01"
          placeholder="0.00"
          required 
          disabled={loading}
        />

        <Input 
          name="item_name" 
          label="Description (Optional)"
          placeholder="e.g. Rice 50kg, Cash payment..."
          disabled={loading}
        />

        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Button type="button" variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" variant={isCredit ? 'danger' : 'success'} disabled={loading}>
            {loading ? 'Saving...' : isCredit ? 'Add Balance' : 'Clear Balance'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
