import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Product from './pages/Product';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import ProductDetail from './pages/ProductDetail';
import SearchPage from './pages/SearchPage';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"                  element={<Product />} />
        <Route path="/add"               element={<AddProduct />} />
        <Route path="/edit/:id"          element={<EditProduct />} />
        <Route path="/products/:id"      element={<ProductDetail />} />
        <Route path="/search"            element={<SearchPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;