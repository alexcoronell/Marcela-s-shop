'use server'

import { createClient } from '@/lib/supabase/server'
import { CartItem } from '@/lib/store/cart'

export async function createOrder(formData: FormData): Promise<string> {
  const supabase = createClient()

  const cartItems = JSON.parse(formData.get('cartItems') as string) as CartItem[]
  
  if (!cartItems || cartItems.length === 0) {
    return JSON.stringify({ success: false, message: 'El carrito está vacío.' })
  }

  const customerData = {
    nombre_completo: formData.get('nombre') as string,
    email: formData.get('email') as string,
    telefono: formData.get('telefono') as string,
    direccion_envio: formData.get('direccion_envio') as string,
  }

  const total = cartItems.reduce((acc, item) => acc + item.precio * item.quantity, 0)

  // Llamamos a la función de base de datos para ejecutar la transacción
  const { data: newOrderId, error } = await supabase.rpc('create_order_with_items', {
    customer_data: customerData,
    order_total: total,
    order_items: cartItems.map(item => ({
      producto_id: item.id,
      cantidad: item.quantity,
      precio_unitario: item.precio
    }))
  })

  if (error) {
    console.error('Error en la transacción del pedido:', error)
    return JSON.stringify({ success: false, message: 'No se pudo crear el pedido.' })
  }

  // Si todo sale bien, devolvemos una respuesta exitosa con el ID del nuevo pedido
  return JSON.stringify({ success: true, orderId: newOrderId })
}
