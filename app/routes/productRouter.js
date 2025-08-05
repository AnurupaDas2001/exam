const express=require('express');
const productController = require('../controller/productController');
const productImage = require('../helper/productImage');
const router = express.Router();


//router
router.get('/', productController.listProducts);
router.get('/add', productController.showAddForm);
router.post('/add', productImage.single('image'), productController.addProduct);
router.get('/edit/:id', productController.showEditForm);
router.post('/edit/:id', productImage.single('image'), productController.updateProduct);
router.get('/delete/:id', productController.deleteProduct);
module.exports = router;