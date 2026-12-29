const { Item } = require('../models/Item');

// GET /api/dashboard
const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalItems,
      totalLost,
      totalFound,
      totalOpen,
      totalClaimed,
      totalReturned,
      recentItems,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: 'Lost' }),
      Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }),
      Item.countDocuments({ status: 'Claimed' }),
      Item.countDocuments({ status: 'Returned' }),
      Item.find().sort({ createdAt: -1 }).limit(5),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalItems,
        totalLost,
        totalFound,
        totalOpen,
        totalClaimed,
        totalReturned,
        recentItems,
      },
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  getDashboardStats,
};