const express = require('express');
const router = express.Router();

// Import controllers
const getCategoriesController = require('../controllers/categories/get');
const createCategoryController = require('../controllers/categories/post');
const deleteCategoryController = require('../controllers/categories/delete');

// Category routes
router.get('/', getCategoriesController);
router.post('/', createCategoryController);
router.delete('/:id', deleteCategoryController);

module.exports = router;