import { logout } from '@/app/(auth)/login/actions'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <section>
      <h1>Panel de Administración</h1>
      <p>Bienvenido, {user?.email}</p>
      
      <nav style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <Link href="/admin/products">
          <button>Gestionar Productos</button>
        </Link>
        <Link href="/admin/orders">
          <button>Gestionar Pedidos</button>
        </Link>
      </nav>

      <form style={{ marginTop: '2rem' }}>
        <button formAction={logout}>Cerrar Sesión</button>
      </form>
    </section>
  )
}
