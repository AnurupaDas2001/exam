const { productModel, productValidation } = require('../model/product');
const { categoryModel, categoryValidation } = require('../model/category');

class AdminController {
  async dashboard(req, res) {
    try {
      const totalCategories = await categoryModel.countDocuments({ isDeleted: false });
      const totalProducts = await productModel.countDocuments({ isDeleted: false });

      res.render('admin/dashboard', {
        totalCategories,
        totalProducts
      });
    } catch (error) {
      console.log(error);
      res.send('Error loading dashboard');
    }
  }
}

module.exports = new AdminController();

