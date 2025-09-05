'use client'

import { useCartStore } from '@/lib/store/cart'
import Link from 'next/link'

export default function Cart({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore()

  const total = items.reduce((acc, item) => acc + item.precio * item.quantity, 0)

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: 'clamp(300px, 90vw, 450px)', // Ancho adaptable
        height: '100%',
        backgroundColor: 'white',
        boxShadow: '-3px 0 15px rgba(0,0,0,0.2)',
        padding: '1.5rem',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s ease-in-out',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 1000,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Tu Carrito</h2>
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
      </div>
      <hr style={{ margin: '1rem 0' }} />

      {items.length === 0 ? (
        <p style={{ flexGrow: 1, textAlign: 'center', marginTop: '2rem' }}>Tu carrito está vacío.</p>
      ) : (
        <div style={{ flexGrow: 1, overflowY: 'auto' }}>
          {items.map(item => (
            <div key={item.id} style={{ display: 'flex', marginBottom: '1rem', alignItems: 'center', gap: '1rem' }}>
              <img src={item.imagen_url} alt={item.nombre} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
              <div style={{ flexGrow: 1 }}>
                <p style={{ fontWeight: 'bold' }}>{item.nombre}</p>
                <p>${item.precio}</p>
                <input 
                  type="number" 
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                  min="1"
                  style={{ width: '50px', marginTop: '0.5rem' }}
                />
              </div>
              <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer' }}>X</button>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </p>
          <Link href="/checkout" onClick={onClose}>
            <button style={{ width: '100%', padding: '1rem', marginTop: '1rem', background: 'blue', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Finalizar Compra
            </button>
          </Link>
          <button 
            onClick={clearCart} 
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem', background: 'transparent', color: 'gray', border: 'none', cursor: 'pointer' }}
          >
            Vaciar Carrito
          </button>
        </div>
      )}
    </div>
  )
}
