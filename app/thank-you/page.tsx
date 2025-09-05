import Link from 'next/link'

export default function ThankYouPage() {
  return (
    <section className="p-8 text-center flex flex-col items-center justify-center" style={{ minHeight: '60vh' }}>
      <h1 className="text-4xl font-bold mb-4">¡Gracias por tu compra!</h1>
      <p className="text-lg mb-8">Hemos recibido tu pedido y lo estaremos procesando pronto.</p>
      <Link href="/">
        <button className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors">
          Volver a la Tienda
        </button>
      </Link>
    </section>
  )
}
