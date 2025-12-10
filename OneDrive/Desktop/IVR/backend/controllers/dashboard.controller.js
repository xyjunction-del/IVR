const Complaint = require('../models/Complaint.model');
const User = require('../models/User.model');
const logger = require('../config/logger');

/**
 * Get citizen dashboard overview
 */
exports.getCitizenOverview = async (req, res) => {
  try {
    const userId = req.user.id;

    const total = await Complaint.countDocuments({ citizenId: userId });
    const pending = await Complaint.countDocuments({
      citizenId: userId,
      status: { $in: ['submitted', 'acknowledged'] },
    });
    const inProgress = await Complaint.countDocuments({
      citizenId: userId,
      status: 'in_progress',
    });
    const resolved = await Complaint.countDocuments({
      citizenId: userId,
      status: { $in: ['resolved', 'closed'] },
    });

    const recentComplaints = await Complaint.find({ citizenId: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('complaintId category status createdAt');

    res.status(200).json({
      status: 'success',
      data: {
        stats: {
          total,
          pending,
          inProgress,
          resolved,
        },
        recentComplaints,
      },
    });
  } catch (error) {
    logger.error('Get citizen overview error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching citizen overview',
    });
  }
};

/**
 * Get admin dashboard overview
 */
exports.getAdminOverview = async (req, res) => {
  try {
    const total = await Complaint.countDocuments();
    const pending = await Complaint.countDocuments({
      status: { $in: ['submitted', 'acknowledged'] },
    });
    const inProgress = await Complaint.countDocuments({ status: 'in_progress' });
    const resolved = await Complaint.countDocuments({ status: 'resolved' });
    const urgent = await Complaint.countDocuments({ priority: 'urgent' });

    // Get today's complaints
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayComplaints = await Complaint.countDocuments({
      createdAt: { $gte: today },
    });

    // Recent complaints
    const recentComplaints = await Complaint.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('citizenId', 'name phoneNumber')
      .select('complaintId category status priority createdAt');

    // Category breakdown
    const categoryStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        stats: {
          total,
          pending,
          inProgress,
          resolved,
          urgent,
          todayComplaints,
        },
        recentComplaints,
        categoryBreakdown: categoryStats,
      },
    });
  } catch (error) {
    logger.error('Get admin overview error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching admin overview',
    });
  }
};

/**
 * Get real-time data for admin dashboard
 */
exports.getRealtimeData = async (req, res) => {
  try {
    // Get complaints from last hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    
    const recentActivity = await Complaint.find({
      updatedAt: { $gte: oneHourAgo },
    })
      .sort({ updatedAt: -1 })
      .limit(20)
      .populate('citizenId', 'name')
      .populate('assignedTo', 'name')
      .select('complaintId category status priority updatedAt');

    // Active field workers
    const activeFieldWorkers = await User.countDocuments({
      role: 'field_worker',
      isActive: true,
    });

    res.status(200).json({
      status: 'success',
      data: {
        recentActivity,
        activeFieldWorkers,
        timestamp: new Date(),
      },
    });
  } catch (error) {
    logger.error('Get realtime data error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching real-time data',
    });
  }
};

/**
 * Get field worker tasks
 */
exports.getFieldWorkerTasks = async (req, res) => {
  try {
    const userId = req.user.id;

    const assignedComplaints = await Complaint.find({
      assignedTo: userId,
      status: { $nin: ['resolved', 'closed'] },
    })
      .sort({ priority: -1, createdAt: 1 })
      .populate('citizenId', 'name phoneNumber location');

    const todayResolved = await Complaint.countDocuments({
      assignedTo: userId,
      status: 'resolved',
      'resolution.resolvedAt': {
        $gte: new Date(new Date().setHours(0, 0, 0, 0)),
      },
    });

    const totalAssigned = await Complaint.countDocuments({
      assignedTo: userId,
      status: { $nin: ['resolved', 'closed'] },
    });

    res.status(200).json({
      status: 'success',
      data: {
        tasks: assignedComplaints,
        stats: {
          totalAssigned,
          todayResolved,
        },
      },
    });
  } catch (error) {
    logger.error('Get field worker tasks error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching tasks',
    });
  }
};
