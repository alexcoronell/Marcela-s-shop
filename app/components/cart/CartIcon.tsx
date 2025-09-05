'use client'

import { useState, useEffect } from 'react'
import { useCartStore } from '@/lib/store/cart'
import Cart from './Cart'

export default function CartIcon() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const items = useCartStore((state) => state.items)
  
  // Este truco con useEffect y estado local previene errores de hidratación
  // entre el servidor (que no tiene carrito) y el cliente (que sí lo tiene en localStorage)
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => {
    setHydrated(true)
  }, [])

  const totalItems = hydrated ? items.reduce((acc, item) => acc + item.quantity, 0) : 0

  return (
    <>
      <button onClick={() => setIsCartOpen(true)} style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem' }}>
        <span>🛒</span>
        {totalItems > 0 && (
          <span style={{
            position: 'absolute',
            top: '-5px',
            right: '-10px',
            background: 'red',
            color: 'white',
            borderRadius: '50%',
            width: '22px',
            height: '22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            {totalItems}
          </span>
        )}
      </button>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
