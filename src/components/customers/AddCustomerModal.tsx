'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { createCustomer } from '@/services/customers'

export function AddCustomerModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    try {
      const formData = new FormData(e.currentTarget)
      await createCustomer(formData)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Failed to create customer')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Customer">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="text-sm text-danger bg-danger/10 p-3 rounded-md">{error}</div>}
        <Input 
          autoFocus
          name="name" 
          label="Customer Name" 
          placeholder="e.g. John Doe" 
          required 
          disabled={loading}
        />
        <Input 
          name="phone" 
          label="Phone Number (Optional)" 
          placeholder="e.g. 9876543210" 
          type="tel"
          disabled={loading}
        />
        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Button type="button" variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add Customer'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
