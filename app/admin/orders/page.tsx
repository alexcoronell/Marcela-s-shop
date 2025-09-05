import { createClient } from '@/lib/supabase/server'
import { updateOrderStatus } from './actions'

// Definimos un tipo para el pedido con el cliente anidado para mayor seguridad de tipos
type OrderWithClient = {
  id: number;
  fecha_pedido: string;
  total: number;
  estado_envio: string;
  Clientes: {
    nombre_completo: string;
    email: string;
  } | null; // El cliente puede ser nulo si la relación falla
};

const ESTADOS_PEDIDO = ["Pendiente", "Enviado", "Entregado", "Cancelado"];

export default async function OrdersPage() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('Pedidos')
    .select(`
      id,
      fecha_pedido,
      total,
      estado_envio,
      Clientes (
        nombre_completo,
        email
      )
    `)
    .order('fecha_pedido', { ascending: false })

  const orders: OrderWithClient[] = data as any;

  if (error) {
    console.error('Error fetching orders:', error)
    return <p className="text-center text-red-500 text-lg mt-8">Error al cargar los pedidos.</p>
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Gestión de Pedidos</h1>
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        {orders && orders.length > 0 ? (
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">ID</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">Fecha</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">Cliente</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">Email</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">Total</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">Estado</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">{order.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{new Date(order.fecha_pedido).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{order.Clientes?.nombre_completo || 'N/A'}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{order.Clientes?.email || 'N/A'}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">${order.total.toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    <form action={updateOrderStatus} className="flex items-center space-x-2">
                      <input type="hidden" name="orderId" value={order.id} />
                      <select name="newStatus" defaultValue={order.estado_envio} className="p-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                        {ESTADOS_PEDIDO.map(estado => (
                          <option key={estado} value={estado}>{estado}</option>
                        ))}
                      </select>
                      <button type="submit" className="bg-blue-500 text-white py-1 px-3 rounded-md text-sm font-medium hover:bg-blue-600 transition-colors duration-200">
                        Guardar
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center text-gray-600 py-4">No hay pedidos para mostrar.</p>
        )}
      </div>
    </section>
  )
}
