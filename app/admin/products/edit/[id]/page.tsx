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
    return <p>Producto no encontrado.</p>
  }

  return (
    <section>
      <h1>Editar Producto</h1>
      <form action={updateProduct}>
        <input type="hidden" name="id" value={product.id} />
        
        <p><label htmlFor="nombre">Nombre del Producto</label><br />
        <input type="text" name="nombre" defaultValue={product.nombre} required /></p>

        <p><label htmlFor="descripcion">Descripción</label><br />
        <textarea name="descripcion" defaultValue={product.descripcion || ''}></textarea></p>

        <p><label htmlFor="precio">Precio</label><br />
        <input type="number" name="precio" step="0.01" defaultValue={product.precio} required /></p>

        <p><label htmlFor="stock">Stock</label><br />
        <input type="number" name="stock" defaultValue={product.stock} required /></p>

        <p><label htmlFor="categoria_id">Categoría</label><br />
        <select name="categoria_id" required defaultValue={product.categoria_id}>
          {categories?.map(category => (
            <option key={category.id} value={category.id}>
              {category.nombre_categoria}
            </option>
          ))}
        </select></p>

        <p><label htmlFor="imagen">Reemplazar Imagen (opcional)</label><br />
        <input type="file" name="imagen" accept="image/*" /></p>
        <p>Imagen actual: <img src={product.imagen_url} alt={product.nombre} width="100" /></p>
        <input type="hidden" name="currentImageUrl" value={product.imagen_url} />

        <button type="submit">Actualizar Producto</button>
      </form>
    </section>
  )
}
