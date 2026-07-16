import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';

export default function Home() {
  const destacados = products.slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-br from-rose-100 to-amber-100 py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-amber-900 leading-tight">
              Endulza tu día <br />
              <span className="text-rose-500">con un bocado</span>
            </h1>
            <p className="mt-4 text-stone-700 text-lg">
              Chucherías, galletas, confituras y chocolates artesanales hechos con amor.
            </p>
            <a
              href="#catalogo"
              className="mt-6 inline-block bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition"
            >
              Ver productos 🍫
            </a>
          </div>
          <div className="flex-1 text-9xl text-center">🍪🍫🍬</div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-amber-900 mb-6 text-center">
          Nuestras categorías
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* PRODUCTOS DESTACADOS */}
      <section id="catalogo" className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-amber-900 mb-6 text-center">
          Los más dulces 🌟
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destacados.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}