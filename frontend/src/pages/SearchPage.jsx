import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import productService from '../services/productService';
import ProductCard from '../components/ProductCard';

function SearchPage() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('');
  const query = new URLSearchParams(search).get('q');

  useEffect(() => {
    if (!query) return;
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await productService.getAll({ search: query, category });
        setProducts(res.data.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchData();
  }, [query, category]);

  const handleDelete = async (id) => {
    await productService.remove(id);
    setProducts((prev) => prev.filter((p) => p._id !== id));
  };

  return (
    <div className="container">
      <h3 className="mb-3">Kết quả tìm kiếm: "{query}"</h3>

      {/* Filter category */}
      <select
        className="form-select w-auto mb-4"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Tất cả</option>
        <option value="Laptop">Laptop</option>
        <option value="Phone">Phone</option>
      </select>

      {loading && (
        <div className="d-flex justify-content-center">
          <div className="spinner-border" role="status" />
        </div>
      )}

      {!loading && products.length === 0 && (
        <p className="text-muted">Không có kết quả nào.</p>
      )}

     <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3">
  {products.map((p) => (
    <div className="col" key={p._id}>
      <ProductCard product={p} onDelete={handleDelete} />
    </div>
  ))}
</div>
    </div>
  );
}

export default SearchPage;