const mongoose = require('mongoose');
const CartSchema = new mongoose.Schema({
  products: [{ productId: String, quantity: Number }]
}, { timestamps: true });
module.exports = mongoose.model('Cart', CartSchema);
