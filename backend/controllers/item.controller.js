const mongoose = require('mongoose');
const { Item, REPORT_TYPES, CATEGORIES, STATUS_VALUES } = require('../models/Item');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const formatValidationError = (err) => {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return { status: 400, message: messages.join('. ') };
  }
  if (err.name === 'CastError') {
    return { status: 400, message: `Invalid value for field: ${err.path}` };
  }
  return null;
};

// POST /api/items
const createItem = async (req, res, next) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    const newItem = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
      status: 'Open',
    });

    return res.status(201).json({
      success: true,
      message: 'Item report created successfully',
      data: newItem,
    });
  } catch (err) {
    const handled = formatValidationError(err);
    if (handled) {
      return res.status(handled.status).json({ success: false, message: handled.message });
    }
    return next(err);
  }
};

// GET /api/items
const getAllItems = async (req, res, next) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.itemName = { $regex: escapeRegex(search.trim()), $options: 'i' };
    }

    if (reportType && reportType !== 'All') {
      if (!REPORT_TYPES.includes(reportType)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid reportType filter. Use Lost or Found.',
        });
      }
      filter.reportType = reportType;
    }

    if (category && category !== 'All') {
      if (!CATEGORIES.includes(category)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid category filter.',
        });
      }
      filter.category = category;
    }

    if (status && status !== 'All') {
      if (!STATUS_VALUES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status filter. Use Open, Claimed, or Returned.',
        });
      }
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (err) {
    return next(err);
  }
};

// GET /api/items/:id
const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format',
      });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (err) {
    return next(err);
  }
};

// PUT /api/items/:id
const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format',
      });
    }

    const allowedFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update',
      });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Item report updated successfully',
      data: updatedItem,
    });
  } catch (err) {
    const handled = formatValidationError(err);
    if (handled) {
      return res.status(handled.status).json({ success: false, message: handled.message });
    }
    return next(err);
  }
};

// DELETE /api/items/:id
const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format',
      });
    }

    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Item report deleted successfully',
      data: deletedItem,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};