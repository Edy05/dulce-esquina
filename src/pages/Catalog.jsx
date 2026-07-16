import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');

  // Obtiene la categoría de la URL (ej: ?categoria=Chocolates)
  const selectedCategory = searchParams.get('categoria') || 'Todas';

  // Lógica de filtrado
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todas' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Función para cambiar la categoría desde los botones
  const handleCategoryClick = (categoryName) => {
    if (categoryName === 'Todas') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: categoryName });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Título y Buscador */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-amber-900 mb-4">Nuestro Catálogo 🍭</h1>
        <p className="text-stone-600 mb-6">Encuentra tus dulces favoritos</p>

        <div className="max-w-md mx-auto relative">
          <input
            type="text"
            placeholder="Buscar galletas, chocolates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-3 rounded-full border border-stone-300 focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
          />
          <span className="absolute right-4 top-3.5 text-stone-400">🔍</span>
        </div>
      </div>

      {/* Botones de Filtro por Categoría */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <button
          onClick={() => handleCategoryClick('Todas')}
          className={`px-5 py-2 rounded-full font-medium transition ${
            selectedCategory === 'Todas'
              ? 'bg-rose-500 text-white shadow-md'
              : 'bg-white text-amber-900 hover:bg-rose-100 border border-stone-200'
          }`}
        >
          Todas
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.name)}
            className={`px-5 py-2 rounded-full font-medium transition flex items-center gap-2 ${
              selectedCategory === cat.name
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-white text-amber-900 hover:bg-rose-100 border border-stone-200'
            }`}
          >
            <span>{cat.emoji}</span> {cat.name}
          </button>
        ))}
      </div>

      {/* Cuadrícula de Productos */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4"></div>
          <h3 className="text-xl font-semibold text-amber-900">No encontramos dulces con ese nombre</h3>
          <p className="text-stone-500">Intenta con otra búsqueda o categoría.</p>
        </div>
      )}
    </div>
  );
}