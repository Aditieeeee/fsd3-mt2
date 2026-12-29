const mongoose = require('mongoose');

const REPORT_TYPES = ['Lost', 'Found'];
const CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];
const STATUS_VALUES = ['Open', 'Claimed', 'Returned'];

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      maxlength: [120, 'Item name must be 120 characters or fewer'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description must be 1000 characters or fewer'],
    },
    reportType: {
      type: String,
      required: [true, 'Report type is required'],
      enum: {
        values: REPORT_TYPES,
        message: 'Report type must be either Lost or Found',
      },
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message:
          'Category must be one of Electronics, ID Card, Books, Bags, Accessories, or Other',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: [200, 'Location must be 200 characters or fewer'],
    },
    reportDate: {
      type: Date,
      required: [true, 'Report date is required'],
    },
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      maxlength: [100, 'Student name must be 100 characters or fewer'],
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
      maxlength: [50, 'Roll number must be 50 characters or fewer'],
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },
    status: {
      type: String,
      enum: {
        values: STATUS_VALUES,
        message: 'Status must be one of Open, Claimed, or Returned',
      },
      default: 'Open',
    },
  },
  {
    collection: 'items',
    timestamps: true,
  }
);

const Item = mongoose.model('Item', itemSchema);

module.exports = {
  Item,
  REPORT_TYPES,
  CATEGORIES,
  STATUS_VALUES,
};