import { createClient } from '@/lib/supabase/server'
import { addProduct } from './actions' 

export default async function NewProductPage() {
  const supabase = createClient()
  const { data: categories } = await supabase.from('Categorias').select('*')

  return (
    <section>
      <h1>Crear Nuevo Producto</h1>
      <form action={addProduct}>
        <p><label htmlFor="nombre">Nombre del Producto</label><br />
        <input type="text" name="nombre" required /></p>

        <p><label htmlFor="descripcion">Descripción</label><br />
        <textarea name="descripcion"></textarea></p>

        <p><label htmlFor="precio">Precio</label><br />
        <input type="number" name="precio" step="0.01" required /></p>

        <p><label htmlFor="stock">Stock</label><br />
        <input type="number" name="stock" required /></p>

        <p><label htmlFor="categoria_id">Categoría</label><br />
        <select name="categoria_id" required defaultValue="">
          <option value="" disabled>Selecciona una categoría</option>
          {categories?.map(category => (
            <option key={category.id} value={category.id}>
              {category.nombre_categoria}
            </option>
          ))}
        </select></p>

        <p><label htmlFor="imagen">Imagen del Producto</label><br />
        <input type="file" name="imagen" accept="image/*" required /></p>

        <button type="submit">Crear Producto</button>
      </form>
    </section>
  )
}
