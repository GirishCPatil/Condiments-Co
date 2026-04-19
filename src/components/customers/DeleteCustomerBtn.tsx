'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { Trash2 } from 'lucide-react'
import { deleteCustomer } from '@/services/customers'
import { useRouter } from 'next/navigation'

export function DeleteCustomerBtn({ id, name }: { id: string, name: string }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${name}? This will also delete all their transaction history. This action cannot be undone.`)) {
      return
    }

    setLoading(true)
    try {
      await deleteCustomer(id)
      router.push('/')
    } catch (error) {
      console.error(error)
      alert('Failed to delete customer')
      setLoading(false)
    }
  }

  return (
    <Button 
      variant="ghost" 
      onClick={handleDelete} 
      disabled={loading}
      className="text-danger hover:bg-danger/10 hover:text-danger border border-transparent hover:border-danger/20"
    >
      <Trash2 className="h-4 w-4 mr-2" />
      {loading ? 'Deleting...' : 'Delete Customer'}
    </Button>
  )
}
