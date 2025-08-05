
const { categoryModel, categoryValidation } = require('../model/category');
const slugify = require('slugify');

const fs = require('fs');
const path = require('path');

class CategoryManagement {
  // List categories
  async listCategories(req, res) {
    try {
      const categories = await categoryModel.find({ isDeleted: false });
      res.render('admin/categories/list', { categories });
    } catch (error) {
      console.log(error);
    }
  }


  async showAddForm(req, res) {
    res.render('admin/categories/add');
  }

  async addCategory(req, res) {
    try {
      await categoryValidation.validateAsync(req.body);
      const slug = slugify(req.body.name, { lower: true });

      const newCategory = new categoryModel({
        name: req.body.name,
        slug,
        image: req.file ? req.file.filename : null
      });

      await newCategory.save();

      req.flash('success', 'Category added successfully');
      res.redirect('/admin/categories');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/admin/categories/add');
    }
  }


  async showEditForm(req, res) {
    try {
      const category = await categoryModel.findById(req.params.id);
      res.render('admin/categories/edit', { category });
    } catch (error) {
      req.flash('error', 'Category not found');
      res.redirect('/admin/categories');
    }
  }

  async updateCategory(req, res) {
    try {
      await categoryValidation.validateAsync(req.body);
      const slug = slugify(req.body.name, { lower: true });

      const category = await categoryModel.findById(req.params.id);

      if (req.file) {
        // Delete old image
        const oldPath = path.join(__dirname, '..', '..', 'uploads', category.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        category.image = req.file.filename;
      }

      category.name = req.body.name;
      category.slug = slug;

      await category.save();

      req.flash('success', 'Category updated');
      res.redirect('/admin/categories');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect(`/admin/categories/edit/${req.params.id}`);
    }
  }

 
  async deleteCategory(req, res) {
    try {
      await categoryModel.findByIdAndUpdate(req.params.id, { isDeleted: true });
      req.flash('success', 'Category deleted (soft)');
      res.redirect('/admin/categories');
    } catch (error) {
      req.flash('error', 'Unable to delete');
      res.redirect('/admin/categories');
    }
  }
}

module.exports = new CategoryManagement();

