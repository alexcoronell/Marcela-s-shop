import { logout } from '@/app/(auth)/login/actions'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <section className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Panel de Administración</h1>
      <p className="text-lg text-gray-700 mb-8">Bienvenido, <span className="font-semibold">{user?.email}</span></p>
      
      <nav className="flex flex-col md:flex-row gap-4 mb-8">
        <Link href="/admin/products">
          <button className="bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full md:w-auto">
            Gestionar Productos
          </button>
        </Link>
        <Link href="/admin/orders">
          <button className="bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 w-full md:w-auto">
            Gestionar Pedidos
          </button>
        </Link>
      </nav>

      <form action={logout}>
        <button className="bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
          Cerrar Sesión
        </button>
      </form>
    </section>
  )
}
