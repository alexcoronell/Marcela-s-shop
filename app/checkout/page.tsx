'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/lib/store/cart'
import { createOrder } from './actions'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCartStore(state => ({
    items: state.items,
    total: state.items.reduce((acc, item) => acc + item.precio * item.quantity, 0),
    clearCart: state.clearCart,
  }))

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFormSubmit = async (formData: FormData) => {
    setIsLoading(true)
    setError(null)
    formData.append('cartItems', JSON.stringify(items))

    try {
      const resultString = await createOrder(formData)
      const result = JSON.parse(resultString)

      if (result.success) {
        clearCart()
        router.push('/thank-you')
      } else {
        setError(result.message || 'Ocurrió un error inesperado.')
      }
    } catch (err) {
      setError('Ocurrió un error al procesar el pedido.')
      console.error(err)
    }

    setIsLoading(false)
  }

  if (!isLoading && items.length === 0) {
    return (
      <section className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>
        <p>Tu carrito está vacío. Añade productos antes de finalizar la compra.</p>
      </section>
    )
  }

  return (
    <section className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Finalizar Compra</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        <div className="border p-6 rounded-lg self-start">
          <h2 className="text-xl font-semibold mb-4">Resumen del Pedido</h2>
          {items.map(item => (
            <div key={item.id} className="flex justify-between items-center mb-3">
              <span>{item.nombre} x {item.quantity}</span>
              <span className="font-mono">${(item.precio * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr className="my-4" />
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="font-mono">${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="border p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Tus Datos</h2>
          <form action={handleFormSubmit}>
            <div className="mb-4">
              <label htmlFor="nombre" className="block mb-1">Nombre Completo</label>
              <input type="text" name="nombre" className="w-full p-2 border rounded" required disabled={isLoading} />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block mb-1">Email</label>
              <input type="email" name="email" className="w-full p-2 border rounded" required disabled={isLoading} />
            </div>
            <div className="mb-4">
              <label htmlFor="telefono" className="block mb-1">Teléfono</label>
              <input type="tel" name="telefono" className="w-full p-2 border rounded" disabled={isLoading} />
            </div>
            <div className="mb-4">
              <label htmlFor="direccion_envio" className="block mb-1">Dirección de Envío</label>
              <textarea name="direccion_envio" className="w-full p-2 border rounded" rows={3} required disabled={isLoading}></textarea>
            </div>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400" disabled={isLoading}>
              {isLoading ? 'Procesando...' : 'Realizar Pedido (Simulado)'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
