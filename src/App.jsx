import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import ScrollToTop from './components/ScrollToTop'; // <--- Añadido
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop /> {/* <--- Añadido (debe estar DENTRO del BrowserRouter) */}
      <ToastProvider>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen bg-amber-50">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/producto/:id" element={<ProductDetail />} />
              <Route path="/carrito" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/exito" element={<OrderSuccess />} />
            </Routes>
          </main>
          <Footer />
          <ToastContainer />
        </CartProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}