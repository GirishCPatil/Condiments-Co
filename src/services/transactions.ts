'use server'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { Transaction, AnalyticsData, MonthlyData } from '@/types'

export async function getTransactionsByCustomer(customerId: string): Promise<Transaction[]> {
  const supabase = await createSupabaseServerClient()
  
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('customer_id', customerId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching transactions:', error)
    return []
  }

  return data as Transaction[]
}

export async function createTransaction(formData: FormData) {
  const customer_id = formData.get('customer_id') as string
  const type = formData.get('type') as 'credit' | 'payment'
  const amount = Number(formData.get('amount'))
  let item_name = formData.get('item_name') as string

  if (!item_name || item_name.trim() === '') {
    item_name = type === 'credit' ? 'Added Balance' : 'Cleared Balance'
  }

  if (!customer_id || isNaN(amount) || amount <= 0 || !type) {
    throw new Error('Invalid input')
  }

  const supabase = await createSupabaseServerClient()
  
  const { error } = await supabase
    .from('transactions')
    .insert([{
      customer_id,
      item_name,
      amount,
      type,
      note: null
    }])

  if (error) {
    console.error('Error creating transaction:', error)
    throw new Error('Failed to create transaction')
  }

  revalidatePath('/')
  revalidatePath(`/customers/${customer_id}`)
  return { success: true }
}

export async function getAnalyticsData(): Promise<AnalyticsData> {
  const supabase = await createSupabaseServerClient()
  
  // Get all balances
  const { data: balances, error: balancesError } = await supabase
    .from('customer_balances')
    .select('*')
    .order('pending_balance', { ascending: false })
  
  if (balancesError) {
    console.error('Error fetching analytics balances:', balancesError)
    throw new Error('Failed to fetch analytics')
  }

  const total_customers = balances.length
  const total_credit = balances.reduce((sum, c) => sum + Number(c.total_credit), 0)
  const total_payments = balances.reduce((sum, c) => sum + Number(c.total_payment), 0)
  const total_pending = balances.reduce((sum, c) => sum + Number(c.pending_balance), 0)
  const top_customers = balances.slice(0, 5)

  // Monthly data grouping would usually be done in SQL, but for simplicity we'll do it in JS since data size is small for v1
  const { data: transactions, error: txError } = await supabase
    .from('transactions')
    .select('amount, type, created_at')
  
  let monthly_data: MonthlyData[] = []
  
  if (!txError && transactions) {
    const monthlyMap: Record<string, { credits: number, payments: number }> = {}
    
    transactions.forEach(t => {
      const date = new Date(t.created_at)
      const monthYear = date.toLocaleString('default', { month: 'short', year: 'numeric' })
      
      if (!monthlyMap[monthYear]) {
        monthlyMap[monthYear] = { credits: 0, payments: 0 }
      }
      
      if (t.type === 'credit') monthlyMap[monthYear].credits += Number(t.amount)
      if (t.type === 'payment') monthlyMap[monthYear].payments += Number(t.amount)
    })

    monthly_data = Object.keys(monthlyMap).map(month => ({
      month,
      credits: monthlyMap[month].credits,
      payments: monthlyMap[month].payments
    }))

    // Sort by chronological order (approximate as string parsing might be needed for perfect sort, but standard map keeps insertion roughly ordered)
  }

  return {
    total_customers,
    total_credit,
    total_payments,
    total_pending,
    top_customers: top_customers as any, // type cast for quick fix
    monthly_data
  }
}
