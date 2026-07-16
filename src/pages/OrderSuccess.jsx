import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function OrderSuccess() {
  // Generamos un número de pedido aleatorio para simular la realidad
  const [orderNumber] = useState(() => Math.floor(Math.random() * 90000) + 10000);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-lg w-full text-center">
        
        {/* Icono animado */}
        <div className="text-8xl mb-6 animate-bounce">🎉</div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
          ¡Pedido Exitoso!
        </h1>
        
        <p className="text-stone-600 text-lg mb-6">
          Gracias por tu compra. Tus dulces están siendo empacados con mucho amor.
        </p>

        {/* Caja con el número de pedido */}
        <div className="bg-rose-50 rounded-xl p-4 mb-8 border border-rose-100">
          <p className="text-sm text-stone-500 mb-1">Número de pedido:</p>
          <p className="text-2xl font-bold text-rose-500">#{orderNumber}</p>
        </div>

        <p className="text-sm text-stone-500 mb-8">
          Hemos enviado los detalles de tu pedido a tu correo electrónico (simulado).
        </p>

        {/* Botón para volver a la tienda */}
        <Link
          to="/catalogo"
          className="inline-block bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-full transition shadow-lg transform hover:-translate-y-1"
        >
          Seguir comprando 🍬
        </Link>
      </div>
    </div>
  );
}