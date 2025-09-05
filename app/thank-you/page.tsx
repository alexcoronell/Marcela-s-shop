import Link from 'next/link'

export default function ThankYouPage() {
  return (
    <section className="container mx-auto px-4 py-16 text-center flex flex-col items-center justify-center min-h-[calc(100vh-160px)]">
      <h1 className="text-5xl font-extrabold text-green-600 mb-6">¡Gracias por tu compra!</h1>
      <p className="text-xl text-gray-700 mb-10">Hemos recibido tu pedido y lo estaremos procesando pronto.</p>
      <Link href="/">
        <button className="bg-blue-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          Volver a la Tienda
        </button>
      </Link>
    </section>
  )
}
