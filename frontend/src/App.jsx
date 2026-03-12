import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar   from './components/Navbar';
import Footer   from './components/Footer';
import Toast    from './components/Toast';
import Home     from './pages/Home';
import Shop     from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart     from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders   from './pages/Orders';
import Profile  from './pages/Profile';
import Login    from './pages/Login';
import Register from './pages/Register';
import { ToastProvider } from './components/Toast';

export default function App() {
  const [page,    setPage]    = useState('home');
  const [pageData, setPageData] = useState(null);
  const [search,  setSearch]  = useState('');

  const navigate = (to, data = null) => {
    setPage(to);
    setPageData(data);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AuthProvider>
      <ToastProvider>
        <CartProvider>
          <Navbar navigate={navigate} search={search} setSearch={setSearch} />
          <main style={{ minHeight: '80vh' }}>
            {page === 'home'     && <Home     navigate={navigate} />}
            {page === 'shop'     && <Shop     navigate={navigate} search={search} />}
            {page === 'product'  && <ProductDetail product={pageData} navigate={navigate} />}
            {page === 'cart'     && <Cart     navigate={navigate} />}
            {page === 'checkout' && <Checkout navigate={navigate} />}
            {page === 'orders'   && <Orders   navigate={navigate} />}
            {page === 'profile'  && <Profile  navigate={navigate} />}
            {page === 'login'    && <Login    navigate={navigate} />}
            {page === 'register' && <Register navigate={navigate} />}
          </main>
          <Footer navigate={navigate} />
        </CartProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
