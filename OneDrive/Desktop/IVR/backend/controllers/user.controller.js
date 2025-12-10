const User = require('../models/User.model');
const logger = require('../config/logger');

/**
 * Get user profile
 */
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    logger.error('Get profile error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching profile',
    });
  }
};

/**
 * Update user profile
 */
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, location } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, location },
      { new: true, runValidators: true }
    ).select('-password');

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    logger.error('Update profile error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error updating profile',
    });
  }
};

/**
 * Update language preference
 */
exports.updateLanguagePreference = async (req, res) => {
  try {
    const { language } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { preferredLanguage: language },
      { new: true }
    ).select('-password');

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    logger.error('Update language error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error updating language',
    });
  }
};

/**
 * Update notification settings
 */
exports.updateNotificationSettings = async (req, res) => {
  try {
    const { sms, email, push } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        'notifications.sms': sms,
        'notifications.email': email,
        'notifications.push': push,
      },
      { new: true }
    ).select('-password');

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    logger.error('Update notifications error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error updating notification settings',
    });
  }
};

/**
 * Register device token for push notifications
 */
exports.registerDeviceToken = async (req, res) => {
  try {
    const { token } = req.body;

    const user = await User.findById(req.user.id);

    if (!user.deviceTokens.includes(token)) {
      user.deviceTokens.push(token);
      await user.save();
    }

    res.status(200).json({
      status: 'success',
      message: 'Device token registered',
    });
  } catch (error) {
    logger.error('Register device token error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error registering device token',
    });
  }
};

/**
 * Get user activity
 */
exports.getUserActivity = async (req, res) => {
  try {
    const Complaint = require('../models/Complaint.model');

    const complaints = await Complaint.find({ citizenId: req.user.id })
      .select('complaintId category status createdAt')
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      status: 'success',
      data: { activity: complaints },
    });
  } catch (error) {
    logger.error('Get user activity error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching user activity',
    });
  }
};
