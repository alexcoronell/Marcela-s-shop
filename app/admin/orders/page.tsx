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
    return <p>Error al cargar los pedidos.</p>
  }

  return (
    <section>
      <h1>Gestión de Pedidos</h1>
      <div style={{ marginTop: '2rem', overflowX: 'auto' }}>
        {orders && orders.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #ccc' }}>
                <th style={{ padding: '8px', textAlign: 'left' }}>ID</th>
                <th style={{ padding: '8px', textAlign: 'left' }}>Fecha</th>
                <th style={{ padding: '8px', textAlign: 'left' }}>Cliente</th>
                <th style={{ padding: '8px', textAlign: 'left' }}>Email</th>
                <th style={{ padding: '8px', textAlign: 'left' }}>Total</th>
                <th style={{ padding: '8px', textAlign: 'left' }}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '8px' }}>{order.id}</td>
                  <td style={{ padding: '8px' }}>{new Date(order.fecha_pedido).toLocaleDateString()}</td>
                  <td style={{ padding: '8px' }}>{order.Clientes?.nombre_completo || 'N/A'}</td>
                  <td style={{ padding: '8px' }}>{order.Clientes?.email || 'N/A'}</td>
                  <td style={{ padding: '8px' }}>${order.total}</td>
                  <td style={{ padding: '8px' }}>
                    <form action={updateOrderStatus}>
                      <input type="hidden" name="orderId" value={order.id} />
                      <select name="newStatus" defaultValue={order.estado_envio}>
                        {ESTADOS_PEDIDO.map(estado => (
                          <option key={estado} value={estado}>{estado}</option>
                        ))}
                      </select>
                      <button type="submit" style={{ marginLeft: '8px' }}>Guardar</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No hay pedidos para mostrar.</p>
        )}
      </div>
    </section>
  )
}
