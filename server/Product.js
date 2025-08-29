const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {type: String, required: true, unique: true, minlength: 3},
    price: {type: Number, required: true},
    description: {type: String, required: true, minlength: 10},
    productUrl: {type: String, required: true, minlength: 10}
})

module.exports = mongoose.model('products', productSchema);