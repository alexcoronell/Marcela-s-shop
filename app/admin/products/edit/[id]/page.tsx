import { createClient } from '@/lib/supabase/server'
import { updateProduct } from '../../actions'

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: product } = await supabase
    .from('Productos')
    .select('*')
    .eq('id', params.id)
    .single()
    
  const { data: categories } = await supabase.from('Categorias').select('*')

  if (!product) {
    return <p className="text-center text-red-500 text-lg mt-8">Producto no encontrado.</p>
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Editar Producto</h1>
      <form action={updateProduct} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <input type="hidden" name="id" value={product.id} />
        
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">Nombre del Producto</label>
          <input type="text" name="nombre" defaultValue={product.nombre} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
        </div>

        <div>
          <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
          <textarea name="descripcion" defaultValue={product.descripcion || ''} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="precio" className="block text-sm font-medium text-gray-700 mb-1">Precio</label>
            <input type="number" name="precio" step="0.01" defaultValue={product.precio} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
            <input type="number" name="stock" defaultValue={product.stock} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
        </div>

        <div>
          <label htmlFor="categoria_id" className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
          <select name="categoria_id" required defaultValue={product.categoria_id} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500">
            {categories?.map(category => (
              <option key={category.id} value={category.id}>
                {category.nombre_categoria}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="imagen" className="block text-sm font-medium text-gray-700 mb-1">Reemplazar Imagen (opcional)</label>
          <input type="file" name="imagen" accept="image/*" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          <p className="mt-2 text-sm text-gray-600">Imagen actual: <img src={product.imagen_url} alt={product.nombre} width="100" className="inline-block ml-2 rounded-md shadow-sm" /></p>
          <input type="hidden" name="currentImageUrl" value={product.imagen_url} />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          Actualizar Producto
        </button>
      </form>
    </section>
  )
}
