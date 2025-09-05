'use client'

import { useCartStore } from '@/lib/store/cart'
import { Database } from '@/lib/supabase/types'

// Extraemos el tipo específico para un producto desde los tipos generados
type Product = Database['public']['Tables']['Productos']['Row'];

export default function ProductView({ product }: { product: Product }) {
  const addItemToCart = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    // Pasamos solo los campos necesarios para el item del carrito
    addItemToCart({
      id: product.id,
      nombre: product.nombre,
      precio: product.precio,
      imagen_url: product.imagen_url ?? '',
    })
    // Reemplazar alert con algo más amigable
    alert(`${product.nombre} ha sido añadido al carrito!`);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-lg">
      <div>
        <img 
          src={product.imagen_url ?? ''} 
          alt={product.nombre} 
          className="w-full h-auto rounded-lg shadow-md object-cover"
        />
      </div>
      <div className="flex flex-col justify-between py-4 md:py-0">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{product.nombre}</h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">{product.descripcion}</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-blue-600 mb-6">${product.precio.toFixed(2)}</p>
          
          <button 
            onClick={handleAddToCart}
            className="w-full md:w-auto bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Añadir al Carrito
          </button>
        </div>
      </div>
    </div>
  )
}
