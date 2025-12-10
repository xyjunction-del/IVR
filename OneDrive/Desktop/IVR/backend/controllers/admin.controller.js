const User = require('../models/User.model');
const Complaint = require('../models/Complaint.model');
const logger = require('../config/logger');

/**
 * Get all users
 */
exports.getAllUsers = async (req, res) => {
  try {
    const { role, page = 1, limit = 20 } = req.query;

    const query = role ? { role } : {};

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await User.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        users,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        total: count,
      },
    });
  } catch (error) {
    logger.error('Get all users error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching users',
    });
  }
};

/**
 * Get user by ID
 */
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    logger.error('Get user error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching user',
    });
  }
};

/**
 * Update user
 */
exports.updateUser = async (req, res) => {
  try {
    const { name, email, role, department, assignedArea } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, role, department, assignedArea },
      { new: true, runValidators: true }
    ).select('-password');

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    logger.error('Update user error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error updating user',
    });
  }
};

/**
 * Delete user
 */
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'User deleted successfully',
    });
  } catch (error) {
    logger.error('Delete user error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error deleting user',
    });
  }
};

/**
 * Activate user
 */
exports.activateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: true },
      { new: true }
    ).select('-password');

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    logger.error('Activate user error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error activating user',
    });
  }
};

/**
 * Deactivate user
 */
exports.deactivateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    ).select('-password');

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    logger.error('Deactivate user error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error deactivating user',
    });
  }
};

/**
 * Get field workers
 */
exports.getFieldWorkers = async (req, res) => {
  try {
    const fieldWorkers = await User.find({ role: 'field_worker' }).select(
      '-password'
    );

    res.status(200).json({
      status: 'success',
      data: { fieldWorkers },
    });
  } catch (error) {
    logger.error('Get field workers error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching field workers',
    });
  }
};

/**
 * Create field worker
 */
exports.createFieldWorker = async (req, res) => {
  try {
    const {
      name,
      phoneNumber,
      email,
      password,
      department,
      employeeId,
      assignedArea,
    } = req.body;

    const fieldWorker = await User.create({
      name,
      phoneNumber,
      email,
      password,
      role: 'field_worker',
      department,
      employeeId,
      assignedArea,
    });

    res.status(201).json({
      status: 'success',
      data: { fieldWorker },
    });
  } catch (error) {
    logger.error('Create field worker error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error creating field worker',
      error: error.message,
    });
  }
};

/**
 * Assign area to field worker
 */
exports.assignArea = async (req, res) => {
  try {
    const { assignedArea } = req.body;

    const fieldWorker = await User.findByIdAndUpdate(
      req.params.id,
      { assignedArea },
      { new: true }
    ).select('-password');

    res.status(200).json({
      status: 'success',
      data: { fieldWorker },
    });
  } catch (error) {
    logger.error('Assign area error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error assigning area',
    });
  }
};

/**
 * Get all complaints (admin view)
 */
exports.getAllComplaints = async (req, res) => {
  try {
    const { status, category, priority, page = 1, limit = 20 } = req.query;

    const query = {};
    if (status) query.status = status;
    if (category) query.category = category;
    if (priority) query.priority = priority;

    const complaints = await Complaint.find(query)
      .populate('citizenId', 'name phoneNumber')
      .populate('assignedTo', 'name employeeId')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Complaint.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        complaints,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        total: count,
      },
    });
  } catch (error) {
    logger.error('Get all complaints error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching complaints',
    });
  }
};

/**
 * Get pending complaints
 */
exports.getPendingComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      status: { $in: ['submitted', 'acknowledged'] },
    })
      .populate('citizenId', 'name phoneNumber')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      data: { complaints },
    });
  } catch (error) {
    logger.error('Get pending complaints error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching pending complaints',
    });
  }
};

/**
 * Get overdue complaints
 */
exports.getOverdueComplaints = async (req, res) => {
  try {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const complaints = await Complaint.find({
      status: { $nin: ['resolved', 'closed'] },
      createdAt: { $lt: sevenDaysAgo },
    })
      .populate('citizenId', 'name phoneNumber')
      .populate('assignedTo', 'name employeeId')
      .sort({ createdAt: 1 });

    res.status(200).json({
      status: 'success',
      data: { complaints },
    });
  } catch (error) {
    logger.error('Get overdue complaints error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching overdue complaints',
    });
  }
};

/**
 * Reject complaint
 */
exports.rejectComplaint = async (req, res) => {
  try {
    const { reason } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        status: 'rejected',
        $push: {
          timeline: {
            status: 'rejected',
            updatedBy: req.user.id,
            remarks: reason,
          },
        },
      },
      { new: true }
    );

    res.status(200).json({
      status: 'success',
      data: { complaint },
    });
  } catch (error) {
    logger.error('Reject complaint error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error rejecting complaint',
    });
  }
};

/**
 * Escalate complaint
 */
exports.escalateComplaint = async (req, res) => {
  try {
    const { remarks } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        priority: 'urgent',
        $push: {
          timeline: {
            status: complaint.status,
            updatedBy: req.user.id,
            remarks: `Escalated: ${remarks}`,
          },
        },
      },
      { new: true }
    );

    res.status(200).json({
      status: 'success',
      data: { complaint },
    });
  } catch (error) {
    logger.error('Escalate complaint error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error escalating complaint',
    });
  }
};

/**
 * Get dashboard statistics
 */
exports.getDashboardStats = async (req, res) => {
  try {
    const total = await Complaint.countDocuments();
    const pending = await Complaint.countDocuments({
      status: { $in: ['submitted', 'acknowledged'] },
    });
    const inProgress = await Complaint.countDocuments({ status: 'in_progress' });
    const resolved = await Complaint.countDocuments({ status: 'resolved' });
    const closed = await Complaint.countDocuments({ status: 'closed' });

    const categoryStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
    ]);

    const priorityStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        overview: {
          total,
          pending,
          inProgress,
          resolved,
          closed,
        },
        byCategory: categoryStats,
        byPriority: priorityStats,
      },
    });
  } catch (error) {
    logger.error('Get dashboard stats error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching dashboard statistics',
    });
  }
};

/**
 * Get reports
 */
exports.getReports = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const query = {};
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const complaints = await Complaint.find(query);

    res.status(200).json({
      status: 'success',
      data: { complaints },
    });
  } catch (error) {
    logger.error('Get reports error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error generating reports',
    });
  }
};

/**
 * Get trends
 */
exports.getTrends = async (req, res) => {
  try {
    const trends = await Complaint.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 },
    ]);

    res.status(200).json({
      status: 'success',
      data: { trends },
    });
  } catch (error) {
    logger.error('Get trends error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching trends',
    });
  }
};

/**
 * Get department-wise statistics
 */
exports.getDepartmentWiseStats = async (req, res) => {
  try {
    const stats = await Complaint.aggregate([
      {
        $group: {
          _id: '$department',
          total: { $sum: 1 },
          pending: {
            $sum: {
              $cond: [
                { $in: ['$status', ['submitted', 'acknowledged']] },
                1,
                0,
              ],
            },
          },
          resolved: {
            $sum: {
              $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0],
            },
          },
        },
      },
    ]);

    res.status(200).json({
      status: 'success',
      data: { stats },
    });
  } catch (error) {
    logger.error('Get department stats error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching department statistics',
    });
  }
};

/**
 * Get settings
 */
exports.getSettings = async (req, res) => {
  try {
    // Placeholder for system settings
    res.status(200).json({
      status: 'success',
      data: {
        settings: {
          maintenanceMode: false,
          smsEnabled: true,
          emailEnabled: true,
        },
      },
    });
  } catch (error) {
    logger.error('Get settings error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching settings',
    });
  }
};

/**
 * Update settings
 */
exports.updateSettings = async (req, res) => {
  try {
    const { settings } = req.body;

    // Placeholder for updating system settings
    res.status(200).json({
      status: 'success',
      data: { settings },
    });
  } catch (error) {
    logger.error('Update settings error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error updating settings',
    });
  }
};
