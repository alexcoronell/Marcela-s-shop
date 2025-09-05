import { createClient } from '@/lib/supabase/server'
import ProductCard from '@/app/components/products/ProductCard'

export default async function Home() {
  const supabase = createClient()
  const { data: products } = await supabase
    .from('Productos')
    .select('*')
    .eq('disponible', true) // Solo mostrar productos disponibles

  return (
    <main className="flex flex-col items-center p-8">
      <h1 className="text-4xl font-bold mb-8">Nuestros Productos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products && products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No hay productos disponibles en este momento.</p>
        )}
      </div>
    </main>
  );
}
