import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import productService from '../services/productService';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('');
  const [confirmId, setConfirmId] = useState(null);

  const fetchProducts = async (cat = '') => {
    setLoading(true);
    try {
      const res = await productService.getAll(cat ? { category: cat } : {});
      setProducts(res.data.data);
    } catch (err) {
      setError('Lỗi khi tải sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    fetchProducts(cat);
  };

  const handleDelete = async () => {
    try {
      await productService.remove(confirmId);
      setProducts((prev) => prev.filter((p) => p._id !== confirmId));
      setConfirmId(null);
    } catch (err) {
      alert('Xóa thất bại');
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  if (error) return <p className="text-danger text-center mt-4">{error}</p>;

  return (
    <div className="container py-4">
      <h2 className="mb-3">Danh sách sản phẩm</h2>

      <select
        className="form-select mb-4 w-auto"
        value={category}
        onChange={(e) => handleCategoryChange(e.target.value)}
      >
        <option value="">Tất cả</option>
        <option value="Laptop">Laptop</option>
        <option value="Phone">Phone</option>
      </select>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3">
        {products.map((p) => (
          <div className="col" key={p._id}>
            <ProductCard product={p} onDelete={(id) => setConfirmId(id)} />
          </div>
        ))}
      </div>

      {confirmId && (
        <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content text-center p-4">
              <h5>Xác nhận xóa</h5>
              <p>Bạn có chắc muốn xóa sản phẩm này không?</p>
              <div className="d-flex gap-2 justify-content-center mt-2">
                <button className="btn btn-danger" onClick={handleDelete}>Xóa</button>
                <button className="btn btn-secondary" onClick={() => setConfirmId(null)}>Hủy</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;