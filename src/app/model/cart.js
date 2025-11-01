const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [
    {
      productId: String,
      title: String,
      price: Number,
      quantity: { type: Number, default: 1 },
      thumbnail: String
    }
  ]
});

module.exports = mongoose.model('Cart', cartSchema);
