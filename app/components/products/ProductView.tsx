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
    alert(`${product.nombre} ha sido añadido al carrito!`)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
      <div>
        <img 
          src={product.imagen_url ?? ''} 
          alt={product.nombre} 
          className="w-full h-auto rounded-lg shadow-lg"
        />
      </div>
      <div className="flex flex-col pt-4">
        <h1 className="text-4xl font-bold">{product.nombre}</h1>
        <p className="text-lg mt-4 text-gray-700">{product.descripcion}</p>
        <p className="text-3xl font-semibold my-6">${product.precio}</p>
        
        <button 
          onClick={handleAddToCart}
          className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300 w-full md:w-auto"
        >
          Añadir al Carrito
        </button>
      </div>
    </div>
  )
}
