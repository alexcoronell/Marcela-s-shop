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
      <section className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Checkout</h1>
        <p className="text-gray-600">Tu carrito está vacío. Añade productos antes de finalizar la compra.</p>
      </section>
    )
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Finalizar Compra</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <div className="border-r border-gray-200 pr-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Resumen del Pedido</h2>
          {items.map(item => (
            <div key={item.id} className="flex justify-between items-center mb-3 pb-2 border-b border-gray-100 last:border-b-0">
              <span className="text-gray-700">{item.nombre} x {item.quantity}</span>
              <span className="font-mono text-gray-900">${(item.precio * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr className="my-4 border-gray-300" />
          <div className="flex justify-between font-bold text-lg text-gray-900">
            <span>Total</span>
            <span className="font-mono">${total.toFixed(2)}</span>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Tus Datos</h2>
          <form action={handleFormSubmit} className="space-y-4">
            <div>
              <label htmlFor="nombre" className="block mb-1 text-sm font-medium text-gray-700">Nombre Completo</label>
              <input type="text" name="nombre" className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" required disabled={isLoading} />
            </div>
            <div>
              <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">Email</label>
              <input type="email" name="email" className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" required disabled={isLoading} />
            </div>
            <div>
              <label htmlFor="telefono" className="block mb-1 text-sm font-medium text-gray-700">Teléfono</label>
              <input type="tel" name="telefono" className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" disabled={isLoading} />
            </div>
            <div>
              <label htmlFor="direccion_envio" className="block mb-1 text-sm font-medium text-gray-700">Dirección de Envío</label>
              <textarea name="direccion_envio" className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" rows={3} required disabled={isLoading}></textarea>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed" disabled={isLoading}>
              {isLoading ? 'Procesando...' : 'Realizar Pedido (Simulado)'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
