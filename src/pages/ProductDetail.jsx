import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext'; // Asegúrate de que esté esta línea

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToast } = useToast(); // Asegúrate de que esté esta línea
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="text-8xl mb-4">🤔</div>
        <h1 className="text-3xl font-bold text-amber-900 mb-4">Dulce no encontrado</h1>
        <p className="text-stone-600 mb-8">Parece que este producto se lo comieron...</p>
        <Link
          to="/catalogo"
          className="inline-block bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-semibold transition"
        >
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    // ¡IMPORTANTE! Aquí NO debe haber ningún alert(). Solo addToast:
    addToast(`¡${quantity} x ${product.name} añadido al carrito!`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <button
        onClick={() => navigate(-1)}
        className="text-amber-900 hover:text-rose-500 font-medium mb-8 flex items-center gap-2 transition"
      >
        ← Volver atrás
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-3xl shadow-xl p-6 md:p-10">
        <div className="bg-rose-50 rounded-2xl overflow-hidden flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[400px] object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="inline-block bg-amber-100 text-amber-800 text-sm font-semibold px-3 py-1 rounded-full w-fit mb-4">
            {product.category}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
            {product.name}
          </h1>

          <p className="text-3xl font-bold text-rose-500 mb-6">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-stone-600 text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="mb-8">
            <span className="text-sm font-semibold text-stone-500">Disponibilidad: </span>
            <span className={product.stock > 10 ? "text-green-600 font-bold" : "text-orange-500 font-bold"}>
              {product.stock > 10 ? "En stock" : `¡Últimas ${product.stock} unidades!`}
            </span>
          </div>

          <div className="mb-8">
            <label className="block text-amber-900 font-semibold mb-3">Cantidad:</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 bg-stone-200 hover:bg-stone-300 rounded-full font-bold text-xl transition"
              >
                -
              </button>
              <span className="text-xl font-bold text-amber-900 w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 bg-stone-200 hover:bg-stone-300 rounded-full font-bold text-xl transition"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            Añadir al carrito 🛒
          </button>
        </div>
      </div>
    </div>
  );
}