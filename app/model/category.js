const mongoose= require('mongoose')
const Schema = mongoose.Schema
const Joi = require('joi');

const categoryValidation = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    'string.empty': 'Name is required',
    'string.min': 'Name should have at least 2 characters'
  })
});


const categorySchema = new Schema({
   name: {
    type: String,
    required: true,
   
  },
  slug: {
    type: String,
    required: true,
  
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const categoryModel = mongoose.model('Category',categorySchema)
module.exports= {categoryModel,categoryValidation}