const Product = require('../models/productModel');
const Fuse = require('fuse.js');

const getAllProducts = async ({ category, search } = {}) => {
  let products = await Product.find(category ? { category: { $regex: category, $options: 'i' } } : {});

  if (search) {
    const fuse = new Fuse(products, {
      keys: ['name', 'category'],
      threshold: 0.4, // 0 = exact, 1 = match anything
    });
    products = fuse.search(search).map((r) => r.item);
  }

  return products;
};

const getProductById = async (id) => {
  return await Product.findById(id);
};

const createProduct = async (data) => {
  return await Product.create(data);
};

const updateProduct = async (id, data) => {
  return await Product.findByIdAndUpdate(id, data, { new: true });
};

const deleteProduct = async (id) => {
  return await Product.findByIdAndDelete(id);
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };