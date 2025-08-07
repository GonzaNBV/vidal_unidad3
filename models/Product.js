const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  tipo: {
    type: String,
    trim: true,
    default: 'General'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', ProductSchema);