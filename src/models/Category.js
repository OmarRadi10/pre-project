// this code copyright @OmarRady -- 36

const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  ownerUsername: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index name and ownerUsername so that they cannot be repeated for the same person.
categorySchema.index({ name: true, ownerUsername: true }, { unique: true });

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;