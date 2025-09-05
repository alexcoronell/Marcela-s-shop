'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateOrderStatus(formData: FormData) {
  const supabase = createClient()

  const orderId = formData.get('orderId') as string
  const newStatus = formData.get('newStatus') as string

  if (!orderId || !newStatus) {
    return { error: 'Información incompleta para actualizar el estado.' }
  }

  const { error } = await supabase
    .from('Pedidos')
    .update({ estado_envio: newStatus })
    .eq('id', orderId)

  if (error) {
    console.error('Error updating order status:', error)
    return { error: 'No se pudo actualizar el estado del pedido.' }
  }

  revalidatePath('/admin/orders')
  return { success: true }
}

// Added a comment to force re-compilation
