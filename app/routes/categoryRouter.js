const express = require('express');
const categoryController = require('../controller/categoryController');
const router = express.Router();

router.get('/', categoryController.listCategories);
router.get('/add', categoryController.showAddForm);
router.post('/add', categoryController.addCategory);
router.get('/edit/:id', categoryController.showEditForm);
router.post('/edit/:id', categoryController.updateCategory);
router.get('/delete/:id', categoryController.deleteCategory);

module.exports = router;
