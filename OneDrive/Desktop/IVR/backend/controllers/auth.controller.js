const User = require('../models/User.model');
const jwt = require('jsonwebtoken');
const logger = require('../config/logger');

/**
 * Generate JWT token
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

/**
 * Register new user
 */
exports.register = async (req, res) => {
  try {
    const { name, phoneNumber, email, password, preferredLanguage } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ phoneNumber });
    if (userExists) {
      return res.status(400).json({
        status: 'error',
        message: 'User already exists with this phone number',
      });
    }

    // Create user
    const user = await User.create({
      name,
      phoneNumber,
      email,
      password,
      preferredLanguage: preferredLanguage || 'en',
    });

    // Generate OTP for verification
    const otp = user.generateOTP();
    await user.save();

    // Send OTP via SMS (integrate with SMS service)
    const smsService = require('../../services/sms/smsService');
    await smsService.sendOTP(phoneNumber, otp);

    res.status(201).json({
      status: 'success',
      message: 'Registration successful. OTP sent to your phone.',
      data: {
        userId: user._id,
        phoneNumber: user.phoneNumber,
      },
    });
  } catch (error) {
    logger.error('Registration error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error in registration',
      error: error.message,
    });
  }
};

/**
 * Login user
 */
exports.login = async (req, res) => {
  try {
    const { phoneNumber, password } = req.body;

    if (!phoneNumber || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide phone number and password',
      });
    }

    // Get user with password
    const user = await User.findOne({ phoneNumber }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials',
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        status: 'error',
        message: 'Your account has been deactivated',
      });
    }

    // Update login info
    user.lastLogin = new Date();
    user.loginCount += 1;
    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      status: 'success',
      token,
      data: {
        user: {
          id: user._id,
          name: user.name,
          phoneNumber: user.phoneNumber,
          email: user.email,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
        },
      },
    });
  } catch (error) {
    logger.error('Login error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error in login',
    });
  }
};

/**
 * Send OTP
 */
exports.sendOTP = async (req, res) => {
  try {
    const { phoneNumber } = req.body;

    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    const otp = user.generateOTP();
    await user.save();

    const smsService = require('../services/sms/smsService');
    await smsService.sendOTP(phoneNumber, otp);

    res.status(200).json({
      status: 'success',
      message: 'OTP sent successfully',
    });
  } catch (error) {
    logger.error('Send OTP error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error sending OTP',
    });
  }
};

/**
 * Verify OTP
 */
exports.verifyOTP = async (req, res) => {
  try {
    const { phoneNumber, otp } = req.body;

    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    if (!user.verifyOTP(otp)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid or expired OTP',
      });
    }

    user.isVerified = true;
    user.otp = undefined;
    await user.save();

    const token = generateToken(user._id);

    res.status(200).json({
      status: 'success',
      message: 'OTP verified successfully',
      token,
    });
  } catch (error) {
    logger.error('Verify OTP error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error verifying OTP',
    });
  }
};

/**
 * Forgot password
 */
exports.forgotPassword = async (req, res) => {
  try {
    const { phoneNumber } = req.body;

    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    const otp = user.generateOTP();
    await user.save();

    const smsService = require('../../services/sms/smsService');
    await smsService.sendOTP(phoneNumber, otp);

    res.status(200).json({
      status: 'success',
      message: 'Password reset OTP sent',
    });
  } catch (error) {
    logger.error('Forgot password error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error in forgot password',
    });
  }
};

/**
 * Reset password
 */
exports.resetPassword = async (req, res) => {
  try {
    const { phoneNumber, otp, newPassword } = req.body;

    const user = await User.findOne({ phoneNumber });
    if (!user || !user.verifyOTP(otp)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid or expired OTP',
      });
    }

    user.password = newPassword;
    user.otp = undefined;
    await user.save();

    res.status(200).json({
      status: 'success',
      message: 'Password reset successfully',
    });
  } catch (error) {
    logger.error('Reset password error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error resetting password',
    });
  }
};

/**
 * Get current user
 */
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    logger.error('Get me error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching user',
    });
  }
};

/**
 * Update profile
 */
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, preferredLanguage } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, preferredLanguage },
      { new: true, runValidators: true }
    );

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
 * Change password
 */
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id).select('+password');

    if (!(await user.comparePassword(currentPassword))) {
      return res.status(400).json({
        status: 'error',
        message: 'Current password is incorrect',
      });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({
      status: 'success',
      message: 'Password changed successfully',
    });
  } catch (error) {
    logger.error('Change password error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error changing password',
    });
  }
};

/**
 * Logout
 */
exports.logout = async (req, res) => {
  try {
    res.status(200).json({
      status: 'success',
      message: 'Logged out successfully',
    });
  } catch (error) {
    logger.error('Logout error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error in logout',
    });
  }
};
