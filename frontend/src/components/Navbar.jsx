import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import productService from '../services/productService';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  // Debounce search
  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }
      try {
        const res = await productService.getAll({ search: query });
        setResults(res.data.data.slice(0, 5));
      } catch (err) {
        console.error(err);
      }
    }, 400);
    return () => clearTimeout(delay);
  }, [query]);

  // Submit search
  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${query}`, { state: { from: location.pathname } });
    setResults([]);
  };

  // Clear search
  const handleClear = () => {
    setQuery('');
    setResults([]);
    if (location.pathname === '/search') {
      const from = location.state?.from || '/';
      navigate(from);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🛒 Product Manager</Link>

        <div className="navbar-nav me-auto">
          <Link className="nav-link" to="/">Danh sách</Link>
          <Link className="nav-link" to="/add">Thêm mới</Link>
        </div>

        {/* SEARCH */}
        <div className="position-relative">
          <form className="d-flex me-3" onSubmit={handleSearch}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Tìm kiếm sản phẩm..."
              value={query}
              style={{ width: '300px' }}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value === '') handleClear();
              }}
            />
            <button className="btn btn-outline-light" type="submit">Tìm</button>
          </form>

          {/* DROPDOWN */}
          {results.length > 0 && (
            <div className="position-absolute bg-white w-100 shadow rounded z-3">
              {results.map((product) => (
                <div
                  key={product._id}
                  className="p-2 border-bottom"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    navigate(`/products/${product._id}`);
                    setResults([]);
                    setQuery('');
                  }}
                >
                  {product.name}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;