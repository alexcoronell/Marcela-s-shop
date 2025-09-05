import { createClient } from '@/lib/supabase/server'
import ProductView from '@/app/components/products/ProductView'

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  
  const { data: product, error } = await supabase
    .from('Productos')
    .select('*')
    .eq('id', params.id)
    .single()

  if (error || !product) {
    return <p>Producto no encontrado.</p>
  }

  return (
    <main className="flex flex-col items-center p-8">
      <ProductView product={product} />
    </main>
  )
}
