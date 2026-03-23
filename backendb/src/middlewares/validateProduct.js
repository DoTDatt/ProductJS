const validateProduct = (req, res, next) => {
  const { name, category, price, stock, image } = req.body;

  if (!name || !category || !image) {
    return res.status(400).json({ success: false, message: 'Thiếu name, category hoặc image' });
  }
  if (!price || price <= 0) {
    return res.status(400).json({ success: false, message: 'price phải lớn hơn 0' });
  }
  if (stock === undefined || stock < 0) {
    return res.status(400).json({ success: false, message: 'stock phải >= 0' });
  }

  next();
};

module.exports = validateProduct;