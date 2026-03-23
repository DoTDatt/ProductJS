import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productService from '../services/productService';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getById(id)
      .then((res) => setProduct(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
      <div className="spinner-border" role="status" />
    </div>
  );

  if (!product) return <p className="text-center mt-4 text-danger">Không tìm thấy sản phẩm</p>;

  return (
    <div className="container py-4" style={{ maxWidth: '500px' }}>
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>← Quay lại</button>
      <div className="card">
        <img src={product.image} alt={product.name} className="card-img-top" style={{ height: '250px', objectFit: 'cover' }} />
        <div className="card-body">
          <h4 className="card-title">{product.name}</h4>
          <p className="mb-1">Category: <strong>{product.category}</strong></p>
          <p className="mb-1">Giá: <strong>${product.price}</strong></p>
          <p className="mb-1">Stock: <strong>{product.stock}</strong></p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;