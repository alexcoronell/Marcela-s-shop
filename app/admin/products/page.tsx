import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { deleteProduct } from './actions'

export default async function ProductsPage() {
  const supabase = createClient()
  const { data: products, error } = await supabase.from('Productos').select('*')

  if (error) {
    console.error('Error fetching products:', error)
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Gestión de Productos</h1>
        <Link href="/admin/products/new">
          <button className="bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            + Nuevo Producto
          </button>
        </Link>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Lista de Productos</h2>
        {products && products.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {products.map((product) => (
              <li key={product.id} className="flex justify-between items-center py-4">
                <span className="text-lg font-medium text-gray-900">{product.nombre} - <span className="text-gray-600">${product.precio.toFixed(2)}</span></span>
                <div className="flex items-center space-x-2">
                  <Link href={`/admin/products/edit/${product.id}`}>
                    <button className="bg-yellow-500 text-white py-1 px-3 rounded-md text-sm font-medium hover:bg-yellow-600 transition-colors duration-200">
                      Editar
                    </button>
                  </Link>
                  <form action={deleteProduct} className="inline-block">
                    <input type="hidden" name="id" value={product.id} />
                    <input type="hidden" name="imageUrl" value={product.imagen_url} />
                    <button type="submit" className="bg-red-500 text-white py-1 px-3 rounded-md text-sm font-medium hover:bg-red-600 transition-colors duration-200">
                      Eliminar
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-600">No hay productos para mostrar.</p>
        )}
      </div>
    </section>
  )
}
