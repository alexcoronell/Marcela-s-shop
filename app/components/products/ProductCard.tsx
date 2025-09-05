import Link from 'next/link';

// Definimos un tipo para el producto para mayor seguridad de tipos
type Product = {
  id: number;
  nombre: string;
  precio: number;
  imagen_url: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px' }}>
        <img 
          src={product.imagen_url} 
          alt={product.nombre} 
          style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: '4px' }} 
        />
        <h3 style={{ marginTop: '1rem', fontSize: '1.1rem' }}>{product.nombre}</h3>
        <p style={{ marginTop: '0.5rem', fontSize: '1.2rem', fontWeight: 'bold' }}>${product.precio}</p>
      </div>
    </Link>
  );
}
