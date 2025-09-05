'use client'

import { useCartStore } from '@/lib/store/cart'
import Link from 'next/link'

export default function Cart({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore()

  const total = items.reduce((acc, item) => acc + item.precio * item.quantity, 0)

  return (
    <div 
      className={`fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl p-6 flex flex-col transition-transform duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Tu Carrito</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-3xl leading-none">&times;</button>
      </div>
      <hr className="border-gray-200 mb-6" />

      {items.length === 0 ? (
        <p className="flex-grow text-center text-gray-600 text-lg mt-8">Tu carrito está vacío.</p>
      ) : (
        <div className="flex-grow overflow-y-auto pr-2 -mr-2">
          {items.map(item => (
            <div key={item.id} className="flex items-center mb-4 pb-4 border-b border-gray-100 last:border-b-0">
              <img src={item.imagen_url} alt={item.nombre} className="w-20 h-20 object-cover rounded-md mr-4" />
              <div className="flex-grow">
                <p className="font-semibold text-gray-800 text-lg">{item.nombre}</p>
                <p className="text-gray-600">${item.precio.toFixed(2)}</p>
                <div className="flex items-center mt-1">
                  <input 
                    type="number" 
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                    min="1"
                    className="w-16 p-1 border border-gray-300 rounded text-center text-gray-700"
                  />
                  <button onClick={() => removeItem(item.id)} className="ml-4 text-red-500 hover:text-red-700 text-sm font-medium">Eliminar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="border-t border-gray-200 pt-6 mt-6">
          <div className="flex justify-between font-bold text-xl text-gray-900 mb-4">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link href="/checkout" onClick={onClose} className="block">
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300">
              Finalizar Compra
            </button>
          </Link>
          <button 
            onClick={clearCart} 
            className="w-full mt-3 text-gray-600 hover:text-gray-800 text-sm font-medium transition-colors duration-300"
          >
            Vaciar Carrito
          </button>
        </div>
      )}
    </div>
  )
}
