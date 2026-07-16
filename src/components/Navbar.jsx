import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  // Función para cerrar el menú al hacer clic en un enlace (mejor UX en móvil)
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-rose-50 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-amber-900 flex items-center gap-2">
          🍭 Dulce Esquina
        </Link>

        {/* Menú de Escritorio (oculto en móvil, visible en md hacia arriba) */}
        <div className="hidden md:flex gap-6 text-amber-900 font-medium items-center">
          <Link to="/" className="hover:text-rose-500 transition">Inicio</Link>
          <Link to="/catalogo" className="hover:text-rose-500 transition">Catálogo</Link>
          <Link to="/carrito" className="hover:text-rose-500 transition relative flex items-center gap-1">
            🛒 Carrito
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-4 bg-rose-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* Botón de Menú Móvil (visible solo en móvil, oculto en md hacia arriba) */}
        <button 
          className="md:hidden text-amber-900 text-2xl focus:outline-none p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir menú"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Menú Desplegable Móvil */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-64 opacity-100 border-t border-rose-200' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col bg-rose-50 px-4 py-4 space-y-4 text-amber-900 font-medium">
          <Link to="/" onClick={closeMenu} className="hover:text-rose-500 transition py-2 border-b border-rose-100">
            🏠 Inicio
          </Link>
          <Link to="/catalogo" onClick={closeMenu} className="hover:text-rose-500 transition py-2 border-b border-rose-100">
            🍫 Catálogo
          </Link>
          <Link to="/carrito" onClick={closeMenu} className="hover:text-rose-500 transition py-2 flex items-center justify-between">
            <span>🛒 Carrito</span>
            {totalItems > 0 && (
              <span className="bg-rose-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}