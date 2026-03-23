import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="card h-100">
      <img src={product.image} alt={product.name} className="card-img-top" style={{ height: '180px', objectFit: 'cover' }} />
      <div className="card-body p-2 d-flex flex-column">
        <h6 className="card-title">{product.name}</h6>
        <p className="mb-1 text-muted small">Category: {product.category}</p>
        <p className="mb-1 small">Giá: <strong>${product.price}</strong></p>
        <p className="mb-2 small">Stock: {product.stock}</p>
        <div className="d-flex gap-1 mt-auto">
          <button className="btn btn-sm btn-outline-primary" onClick={() => navigate(`/products/${product._id}`)}>Chi tiết</button>
          <button className="btn btn-sm btn-outline-warning" onClick={() => navigate(`/edit/${product._id}`)}>Sửa</button>
          <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(product._id)}>Xóa</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;