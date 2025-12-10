const Complaint = require('../models/Complaint.model');
const User = require('../models/User.model');
const logger = require('../config/logger');

/**
 * Create new complaint
 */
exports.createComplaint = async (req, res) => {
  try {
    const {
      category,
      description,
      location,
      priority,
      language = 'en',
    } = req.body;

    // Handle uploaded files
    const media = req.files?.map(file => ({
      type: file.mimetype.startsWith('image') ? 'image' : 'video',
      url: file.path,
    })) || [];

    const complaint = await Complaint.create({
      citizenId: req.user.id,
      phoneNumber: req.user.phoneNumber,
      category,
      description: {
        text: description,
        language,
      },
      location,
      media,
      priority: priority || 'medium',
      source: 'mobile_app',
    });

    // Send SMS confirmation
    const smsService = require('../../services/sms/smsService');
    await smsService.sendStatusUpdate(
      req.user.phoneNumber,
      complaint.complaintId,
      'submitted',
      language
    );

    res.status(201).json({
      status: 'success',
      data: { complaint },
    });
  } catch (error) {
    logger.error('Create complaint error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error creating complaint',
      error: error.message,
    });
  }
};

/**
 * Get complaint by ID
 */
exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('citizenId', 'name phoneNumber')
      .populate('assignedTo', 'name employeeId department');

    if (!complaint) {
      return res.status(404).json({
        status: 'error',
        message: 'Complaint not found',
      });
    }

    // Increment views
    complaint.views += 1;
    await complaint.save();

    res.status(200).json({
      status: 'success',
      data: { complaint },
    });
  } catch (error) {
    logger.error('Get complaint error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching complaint',
    });
  }
};

/**
 * Get user's complaints
 */
exports.getMyComplaints = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const query = { citizenId: req.user.id };
    if (status) query.status = status;

    const complaints = await Complaint.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('assignedTo', 'name department');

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
    logger.error('Get my complaints error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching complaints',
    });
  }
};

/**
 * Get public complaints
 */
exports.getPublicComplaints = async (req, res) => {
  try {
    const { page = 1, limit = 20, category, status } = req.query;

    const query = { isPublic: true };
    if (category) query.category = category;
    if (status) query.status = status;

    const complaints = await Complaint.find(query)
      .select('-citizenId.phoneNumber')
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
    logger.error('Get public complaints error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching complaints',
    });
  }
};

/**
 * Get nearby complaints
 */
exports.getNearbyComplaints = async (req, res) => {
  try {
    const { longitude, latitude, maxDistance = 5000 } = req.query;

    if (!longitude || !latitude) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide longitude and latitude',
      });
    }

    const complaints = await Complaint.find({
      'location.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
          },
          $maxDistance: parseInt(maxDistance),
        },
      },
      isPublic: true,
    }).limit(50);

    res.status(200).json({
      status: 'success',
      data: { complaints },
    });
  } catch (error) {
    logger.error('Get nearby complaints error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching nearby complaints',
    });
  }
};

/**
 * Update complaint status
 */
exports.updateComplaintStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({
        status: 'error',
        message: 'Complaint not found',
      });
    }

    complaint.status = status;
    complaint.timeline.push({
      status,
      updatedBy: req.user.id,
      remarks,
      timestamp: new Date(),
    });

    await complaint.save();

    // Send SMS notification
    const smsService = require('../../services/sms/smsService');
    const citizen = await User.findById(complaint.citizenId);
    await smsService.sendStatusUpdate(
      citizen.phoneNumber,
      complaint.complaintId,
      status,
      citizen.preferredLanguage
    );

    res.status(200).json({
      status: 'success',
      data: { complaint },
    });
  } catch (error) {
    logger.error('Update status error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error updating complaint status',
    });
  }
};

/**
 * Assign complaint
 */
exports.assignComplaint = async (req, res) => {
  try {
    const { assignedTo, department } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        assignedTo,
        department,
        status: 'assigned',
        $push: {
          timeline: {
            status: 'assigned',
            updatedBy: req.user.id,
            remarks: `Assigned to ${department}`,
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
    logger.error('Assign complaint error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error assigning complaint',
    });
  }
};

/**
 * Resolve complaint
 */
exports.resolveComplaint = async (req, res) => {
  try {
    const { remarks } = req.body;

    const resolutionImages = req.files?.map(file => file.path) || [];

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        status: 'resolved',
        resolution: {
          resolvedAt: new Date(),
          resolvedBy: req.user.id,
          remarks,
          resolutionImages,
        },
        $push: {
          timeline: {
            status: 'resolved',
            updatedBy: req.user.id,
            remarks,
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
    logger.error('Resolve complaint error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error resolving complaint',
    });
  }
};

/**
 * Submit feedback
 */
exports.submitFeedback = async (req, res) => {
  try {
    const { rating, comments } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        feedback: {
          rating,
          comments,
          submittedAt: new Date(),
        },
        status: 'closed',
      },
      { new: true }
    );

    res.status(200).json({
      status: 'success',
      data: { complaint },
    });
  } catch (error) {
    logger.error('Submit feedback error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error submitting feedback',
    });
  }
};

/**
 * Get complaint analytics
 */
exports.getComplaintAnalytics = async (req, res) => {
  try {
    const analytics = await Complaint.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const categoryStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        byStatus: analytics,
        byCategory: categoryStats,
      },
    });
  } catch (error) {
    logger.error('Get analytics error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching analytics',
    });
  }
};

/**
 * Get complaint heatmap data
 */
exports.getComplaintHeatmap = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      'location.coordinates': { $exists: true },
    }).select('location.coordinates category status');

    const heatmapData = complaints.map(c => ({
      lat: c.location.coordinates[1],
      lng: c.location.coordinates[0],
      category: c.category,
      status: c.status,
    }));

    res.status(200).json({
      status: 'success',
      data: { heatmap: heatmapData },
    });
  } catch (error) {
    logger.error('Get heatmap error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching heatmap data',
    });
  }
};
