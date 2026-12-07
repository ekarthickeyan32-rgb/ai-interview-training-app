const User = require('../models/User');
const Payment = require('../models/Payment');
const Simulation = require('../models/Simulation');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const premiumUsers = await User.countDocuments({ isPremium: true });
    const totalSimulations = await Simulation.countDocuments();
    
    // Revenue analytics
    const payments = await Payment.find({ status: 'completed' });
    const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);

    // Activity trend (Last 7 days - Placeholder logic)
    const dailyRegistrations = await User.aggregate([
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$registrationDate" } }, count: { $sum: 1 } } },
      { $sort: { "_id": 1 } },
      { $limit: 7 }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        premiumUsers,
        totalSimulations,
        totalRevenue,
        dailyRegistrations
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).sort('-registrationDate');
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

module.exports = { getDashboardStats, getAllUsers };
