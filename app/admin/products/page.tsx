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
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Gestión de Productos</h1>
        <Link href="/admin/products/new">
          <button>+ Nuevo Producto</button>
        </Link>
      </div>
      
      <div style={{ marginTop: '2rem' }}>
        <h2>Lista de Productos</h2>
        {products && products.length > 0 ? (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {products.map((product) => (
              <li key={product.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ccc', padding: '10px 0' }}>
                <span>{product.nombre} - ${product.precio}</span>
                <div>
                  <Link href={`/admin/products/edit/${product.id}`} style={{ marginRight: '10px' }}>
                    <button>Editar</button>
                  </Link>
                  <form action={deleteProduct} style={{ display: 'inline' }}>
                    <input type="hidden" name="id" value={product.id} />
                    <input type="hidden" name="imageUrl" value={product.imagen_url} />
                    <button type="submit">Eliminar</button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No hay productos para mostrar.</p>
        )}
      </div>
    </section>
  )
}
