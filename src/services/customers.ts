'use server'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { Customer, CustomerWithBalance, DashboardStats } from '@/types'

export async function getCustomersWithBalance(searchQuery?: string): Promise<CustomerWithBalance[]> {
  const supabase = await createSupabaseServerClient()
  
  let query = supabase
    .from('customer_balances')
    .select('*')
    .order('pending_balance', { ascending: false })
    .order('last_transaction_at', { ascending: false })

  if (searchQuery) {
    query = query.ilike('name', `%${searchQuery}%`)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching customers:', error)
    return []
  }

  return data as CustomerWithBalance[]
}

export async function getCustomerById(id: string): Promise<CustomerWithBalance | null> {
  const supabase = await createSupabaseServerClient()
  
  const { data, error } = await supabase
    .from('customer_balances')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error(`Error fetching customer ${id}:`, error)
    return null
  }

  return data as CustomerWithBalance
}

export async function createCustomer(formData: FormData) {
  const name = formData.get('name') as string
  const phone = formData.get('phone') as string

  if (!name) throw new Error('Name is required')

  const supabase = await createSupabaseServerClient()
  
  const { error } = await supabase
    .from('customers')
    .insert([{ name, phone: phone || null }])

  if (error) {
    console.error('Error creating customer:', error)
    throw new Error('Failed to create customer')
  }

  revalidatePath('/')
  return { success: true }
}

export async function deleteCustomer(id: string) {
  const supabase = await createSupabaseServerClient()
  
  const { error } = await supabase
    .from('customers')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting customer:', error)
    throw new Error('Failed to delete customer')
  }

  revalidatePath('/')
  return { success: true }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createSupabaseServerClient()

  // We can get these stats by aggregating from the customer_balances view
  const { data, error } = await supabase
    .from('customer_balances')
    .select('pending_balance')

  if (error) {
    console.error('Error fetching dashboard stats:', error)
    return { total_customers: 0, total_pending: 0 }
  }

  const total_customers = data.length
  const total_pending = data.reduce((sum, c) => sum + Number(c.pending_balance), 0)

  return { total_customers, total_pending }
}
