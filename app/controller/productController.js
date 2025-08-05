const { productModel, productValidation } = require('../model/product');

const slugify = require('slugify');
const fs = require('fs');
const path = require('path');

class ProductController {
  async listProducts(req, res) {
  const products = await productModel.find({ isDeleted: false }).populate('category');

  res.render('admin/products/list', {
    products,
    messages: {
      success: req.flash('success'),
      error: req.flash('error')
    }
  });
}


  async showAddForm(req, res) {
  const categories = await categoryModel.find({ isDeleted: false });
  res.render('admin/products/add', {
    categories,
    messages: {
      success: req.flash('success'),
      error: req.flash('error')
    }
  });
}


  async addProduct(req, res) {
    try {
      await productValidation.validateAsync(req.body);
      const slug = slugify(req.body.name, { lower: true });

      await productModel.create({
        name: req.body.name,
        slug,
        description: req.body.description,
        category: req.body.category,
        image: req.file.filename
      });

      req.flash('success', 'Product added successfully');
      res.redirect('/admin/products');
    } catch (err) {
      req.flash('error', err.message);
      res.redirect('/admin/products/add');
    }
  }


  async showEditForm(req, res) {
    const product = await productModel.findById(req.params.id);
    const categories = await categoryModel.find({ isDeleted: false });
    res.render('admin/products/edit', { product, categories });
  }

  async updateProduct(req, res) {
    try {
      await productValidation.validateAsync(req.body);
      const slug = slugify(req.body.name, { lower: true });

      const product = await productModel.findById(req.params.id);

      if (req.file) {
        const oldPath = path.join(__dirname, '..', 'public', 'uploads', product.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        product.image = req.file.filename;
      }

      product.name = req.body.name;
      product.slug = slug;
      product.description = req.body.description;
      product.category = req.body.category;

      await product.save();

      req.flash('success', 'Product updated');
      res.redirect('/admin/products');
    } catch (err) {
      req.flash('error', err.message);
      res.redirect(`/admin/products/edit/${req.params.id}`);
    }
  }

  async deleteProduct(req, res) {
    const product = await productModel.findById(req.params.id);

    const imagePath = path.join(__dirname, '..', 'public', 'uploads', product.image);
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);

    product.isDeleted = true;
    await product.save();

    req.flash('success', 'Product deleted');
    res.redirect('/admin/products');
  }
}

module.exports = new ProductController();

