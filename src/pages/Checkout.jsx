import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    direccion: '',
    ciudad: '',
    codigoPostal: '',
  });

  // Si el carrito está vacío, mostramos un mensaje y un botón para volver
  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="text-8xl mb-4">🛒</div>
        <h1 className="text-3xl font-bold text-amber-900 mb-4">Tu carrito está vacío</h1>
        <p className="text-stone-600 mb-8">Añade algunos dulces antes de finalizar la compra.</p>
        <Link
          to="/catalogo"
          className="inline-block bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-semibold transition"
        >
          Ir al catálogo 
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulamos el proceso de compra
    addToast('¡Pedido realizado con éxito! 🎉');
    clearCart(); // Vaciamos el carrito
    
    // Redirigimos al inicio después de 1.5 segundos
    setTimeout(() => {
      navigate('/exito');
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-amber-900 mb-8 text-center md:text-left">
        Finalizar compra
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COLUMNA IZQUIERDA: Formulario de envío (ocupa 2/3 en escritorio) */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 md:p-8 space-y-5">
            <h2 className="text-xl font-bold text-amber-900 mb-4">Datos de envío</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-amber-900 font-semibold mb-2 text-sm">Nombre completo</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-amber-900 font-semibold mb-2 text-sm">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-amber-900 font-semibold mb-2 text-sm">Dirección</label>
                <input
                  type="text"
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="block text-amber-900 font-semibold mb-2 text-sm">Ciudad</label>
                <input
                  type="text"
                  name="ciudad"
                  value={formData.ciudad}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="block text-amber-900 font-semibold mb-2 text-sm">Código Postal</label>
                <input
                  type="text"
                  name="codigoPostal"
                  value={formData.codigoPostal}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-full transition shadow-lg mt-4"
            >
              Confirmar y Pagar 🎉
            </button>
          </form>
        </div>

        {/* COLUMNA DERECHA: Resumen del pedido (ocupa 1/3 en escritorio) */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 sticky top-24">
            <h2 className="text-xl font-bold text-amber-900 mb-4">Tu pedido</h2>
            
            {/* Lista de productos */}
            <div className="max-h-64 overflow-y-auto pr-2 mb-4 space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 border-b border-stone-100 pb-3">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-14 h-14 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-amber-900 line-clamp-1">{item.name}</p>
                    <p className="text-xs text-stone-500">Cant: {item.quantity} x ${item.price.toFixed(2)}</p>
                  </div>
                  <p className="font-bold text-amber-900 text-sm">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="border-t-2 border-dashed border-stone-200 pt-4 flex justify-between items-center">
              <span className="text-lg font-bold text-amber-900">Total:</span>
              <span className="text-2xl font-bold text-rose-500">${total.toFixed(2)}</span>
            </div>
            
            <p className="text-xs text-stone-400 mt-4 text-center">
              * Envío simulado. No se realizará ningún cobro real.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}