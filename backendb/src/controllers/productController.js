const productService = require('../services/productService');
const { sendSuccess, sendError } = require('../utils/response');

const getProducts = async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const products = await productService.getAllProducts({ category, search });
    sendSuccess(res, products, 'Products fetched successfully');
  } catch (err) { next(err); }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    if (!product) return sendError(res, `Product id ${req.params.id} not found`, 404);
    sendSuccess(res, product, 'Product fetched successfully');
  } catch (err) { next(err); }
};

const createProduct = async (req, res, next) => {
  try {
    const newProduct = await productService.createProduct(req.body);
    sendSuccess(res, newProduct, 'Product created successfully', 201);
  } catch (err) { next(err); }
};

const updateProduct = async (req, res, next) => {
  try {
    const updated = await productService.updateProduct(req.params.id, req.body);
    if (!updated) return sendError(res, `Product id ${req.params.id} not found`, 404);
    sendSuccess(res, updated, 'Product updated successfully');
  } catch (err) { next(err); }
};

const deleteProduct = async (req, res, next) => {
  try {
    const deleted = await productService.deleteProduct(req.params.id);
    if (!deleted) return sendError(res, `Product id ${req.params.id} not found`, 404);
    sendSuccess(res, deleted, 'Product deleted successfully');
  } catch (err) { next(err); }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };