const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name:    { type: String, required: true },
    rating:  { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name:          { type: String, required: true, trim: true },
    description:   { type: String, required: true },
    price:         { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, default: 0 },
    category:      { type: String, required: true },
    subcategory:   { type: String, default: '' },
    images:        [{ type: String }],
    stock:         { type: Number, required: true, default: 0 },
    unit:          { type: String, default: 'piece' },  // kg, g, liter, piece, dozen
    weight:        { type: String, default: '' },
    brand:         { type: String, default: '' },
    tags:          [{ type: String }],
    isFeatured:    { type: Boolean, default: false },
    isOrganic:     { type: Boolean, default: false },
    reviews:       [reviewSchema],
    rating:        { type: Number, default: 0 },
    numReviews:    { type: Number, default: 0 },
    seller:        { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// Recalculate average rating
productSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) {
    this.rating     = 0;
    this.numReviews = 0;
  } else {
    this.numReviews = this.reviews.length;
    this.rating     = this.reviews.reduce((acc, r) => acc + r.rating, 0) / this.reviews.length;
  }
};

module.exports = mongoose.model('Product', productSchema);
