import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/catalogo?categoria=${category.name}`}
      className={`${category.color} rounded-2xl p-6 text-center hover:scale-105 transition shadow`}
    >
      <div className="text-5xl mb-2">{category.emoji}</div>
      <h3 className="font-bold text-amber-900">{category.name}</h3>
    </Link>
  );
}