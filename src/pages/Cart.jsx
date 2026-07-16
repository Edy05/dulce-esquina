import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="text-8xl mb-4">🛒</div>
        <h1 className="text-3xl font-bold text-amber-900 mb-4">Tu carrito está vacío</h1>
        <p className="text-stone-600 mb-8">¡Añade algunos dulces para endulzar tu día!</p>
        <Link
          to="/catalogo"
          className="inline-block bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-semibold transition"
        >
          Ver catálogo 🍫
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-amber-900 mb-8">Tu carrito </h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 border-b border-stone-200 last:border-0"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-amber-900">{item.name}</h3>
              <p className="text-rose-500 font-bold">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 bg-stone-200 hover:bg-stone-300 rounded-full font-bold"
              >
                -
              </button>
              <span className="w-8 text-center font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 bg-stone-200 hover:bg-stone-300 rounded-full font-bold"
              >
                +
              </button>
            </div>
            <p className="font-bold text-amber-900 w-20 text-right">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-rose-500 hover:text-rose-700 text-xl"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg text-stone-700">Total:</span>
          <span className="text-3xl font-bold text-rose-500">${total.toFixed(2)}</span>
        </div>
        <div className="flex gap-3">
          <button
            onClick={clearCart}
            className="flex-1 bg-stone-200 hover:bg-stone-300 text-stone-800 py-3 rounded-full font-semibold transition"
          >
            Vaciar carrito
          </button>
          <Link
            to="/checkout"
            className="flex-1 bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-full font-semibold text-center transition"
          >
            Finalizar compra 🎉
          </Link>
        </div>
      </div>
    </div>
  );
}