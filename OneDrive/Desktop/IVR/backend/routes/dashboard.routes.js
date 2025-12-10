const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboard.controller');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// Citizen dashboard
router.get('/citizen/overview', dashboardController.getCitizenOverview);

// Admin/Supervisor dashboard
router.get(
  '/admin/overview',
  authorize('admin', 'supervisor', 'super_admin'),
  dashboardController.getAdminOverview
);

router.get(
  '/admin/realtime',
  authorize('admin', 'supervisor', 'super_admin'),
  dashboardController.getRealtimeData
);

// Field worker dashboard
router.get(
  '/field-worker/tasks',
  authorize('field_worker'),
  dashboardController.getFieldWorkerTasks
);

module.exports = router;
