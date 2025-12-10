const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaint.controller');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/public', complaintController.getPublicComplaints);
router.get('/nearby', complaintController.getNearbyComplaints);

// Protected routes (require authentication)
router.use(protect);

// Citizen routes
router.post(
  '/',
  upload.array('media', 5),
  complaintController.createComplaint
);
router.get('/my-complaints', complaintController.getMyComplaints);
router.get('/:id', complaintController.getComplaintById);
router.post('/:id/feedback', complaintController.submitFeedback);

// Admin/Field worker routes
router.put(
  '/:id/status',
  authorize('admin', 'field_worker', 'supervisor'),
  complaintController.updateComplaintStatus
);

router.put(
  '/:id/assign',
  authorize('admin', 'supervisor'),
  complaintController.assignComplaint
);

router.post(
  '/:id/resolve',
  authorize('admin', 'field_worker'),
  upload.array('resolutionImages', 3),
  complaintController.resolveComplaint
);

// Analytics routes
router.get(
  '/analytics/summary',
  authorize('admin', 'supervisor'),
  complaintController.getComplaintAnalytics
);

router.get(
  '/analytics/heatmap',
  authorize('admin', 'supervisor'),
  complaintController.getComplaintHeatmap
);

module.exports = router;
