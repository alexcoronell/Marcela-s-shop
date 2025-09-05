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
    <Link href={`/product/${product.id}`} className="block group">
      <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 bg-white">
        <img 
          src={product.imagen_url} 
          alt={product.nombre} 
          className="w-full h-48 object-cover object-center rounded-t-lg group-hover:scale-105 transition-transform duration-300"
        />
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300 truncate">{product.nombre}</h3>
          <p className="mt-2 text-xl font-bold text-gray-900">${product.precio.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
}
