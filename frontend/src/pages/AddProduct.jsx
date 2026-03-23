import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import productService from '../services/productService';

const AddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', category: '', price: '', image: '', stock: '' });
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await productService.create({ ...form, price: Number(form.price), stock: Number(form.stock) });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi khi thêm sản phẩm');
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: '500px' }}>
      <h2 className="mb-4">Thêm sản phẩm</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Tên</label>
          <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Category</label>
          <select className="form-select" name="category" value={form.category} onChange={handleChange} required>
            <option value="">Chọn category</option>
            <option value="Laptop">Laptop</option>
            <option value="Phone">Phone</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Giá</label>
          <input className="form-control" name="price" type="number" value={form.price} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Image URL</label>
          <input className="form-control" name="image" value={form.image} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Stock</label>
          <input className="form-control" name="stock" type="number" value={form.stock} onChange={handleChange} required />
        </div>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">Thêm</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Hủy</button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;