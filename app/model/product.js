const mongoose = require('mongoose');
const Schema = mongoose.Schema
const Joi = require('joi');

const productValidation = Joi.object({
  name: Joi.string().required().min(2),
  category: Joi.string().required(),
  description: Joi.string().allow('').optional()
});

const productSchema = new Schema({

  name: 
  {  type: String,
     required: true
     },
  slug: 
  { 
    type: String, 
    required: true, 
    unique: true 
},
  description: 
  { type: String, 
    required:true
  },
  image:
   { 
    type: String 
},
  isDeleted: 
  {
     type: Boolean, 
     default: false 
    },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true,
  },
},
 { timestamps: true });
 const productModel = mongoose.model('Product', productSchema)
 module.exports= {productModel,productValidation}

