const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { protect, authorize } = require('../middleware/auth');

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin', 'super_admin'));

// User management
router.get('/users', adminController.getAllUsers);
router.get('/users/:id', adminController.getUserById);
router.put('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUser);
router.post('/users/:id/activate', adminController.activateUser);
router.post('/users/:id/deactivate', adminController.deactivateUser);

// Field worker management
router.get('/field-workers', adminController.getFieldWorkers);
router.post('/field-workers', adminController.createFieldWorker);
router.put('/field-workers/:id/assign-area', adminController.assignArea);

// Complaint management
router.get('/complaints', adminController.getAllComplaints);
router.get('/complaints/pending', adminController.getPendingComplaints);
router.get('/complaints/overdue', adminController.getOverdueComplaints);
router.post('/complaints/:id/reject', adminController.rejectComplaint);
router.post('/complaints/:id/escalate', adminController.escalateComplaint);

// Dashboard & Analytics
router.get('/dashboard/stats', adminController.getDashboardStats);
router.get('/analytics/reports', adminController.getReports);
router.get('/analytics/trends', adminController.getTrends);
router.get('/analytics/department-wise', adminController.getDepartmentWiseStats);

// System settings
router.get('/settings', adminController.getSettings);
router.put('/settings', adminController.updateSettings);

module.exports = router;
