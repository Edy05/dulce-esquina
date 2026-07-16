import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext'; // Asegúrate de que esté esta línea

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToast } = useToast(); // Asegúrate de que esté esta línea

  const handleAdd = (e) => {
    e.preventDefault(); 
    addToCart(product);
    
    // ¡IMPORTANTE! Aquí NO debe haber ningún alert(). Solo addToast:
    addToast(`¡${product.name} añadido al carrito!`); 
  };

  return (
    <Link
      to={`/producto/${product.id}`}
      className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden group"
    >
      <div className="aspect-square overflow-hidden bg-rose-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-amber-900 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-stone-600 mt-1 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold text-rose-500">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAdd}
            className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium transition"
          >
            Añadir 🛒
          </button>
        </div>
      </div>
    </Link>
  );
}