const { productModel,productValidation} = require('../model/product');
const { categoryModel,categoryValidation } = require('../model/category');

class CustomerController {
  
  async homepage(req, res) {
    try {
      const { category, keyword } = req.query;
      const query = { isDeleted: false };

      if (category) query.category = category;
      if (keyword) {
        query.$or = [
          { name: { $regex: keyword, $options: 'i' } },
          { description: { $regex: keyword, $options: 'i' } }
        ];
      }

      const [products, categories] = await Promise.all([
        productModel.find(query).populate('category'),   
        categoryModel.find({ isDeleted: false })         
      ]);

      res.render('customer/index', {
        products,
        categories,
        selectedCategory: category || '',
        searchKeyword: keyword || ''
      });
    } catch (err) {
      console.log(err);
      res.send('Error loading homepage');
    }
  }

  
  async productDetail(req, res) {
    try {
      const product = await productModel.findOne({ slug: req.params.slug, isDeleted: false }).populate('category'); 
      if (!product) return res.send('Product not found');

      res.render('customer/detail', { product });
    } catch (err) {
      console.log(err);
      res.send('Error loading product');
    }
  }
}

module.exports = new CustomerController();

