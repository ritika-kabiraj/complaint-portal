const express = require('express');
const route = express.Router();
const FrontController = require('../controllers/FrontController');
const { AuthController, requireUserAuth, requireTechnicianAuth, requireAdminAuth} = require('../controllers/AuthController');

const FaultController = require('../controllers/FaultController');
const path = require('path');
const pool = require('../db/db');



// Home page
route.get('/', FrontController.home);

// Auth
route.get('/login', AuthController.loginPage);
route.post('/login', AuthController.login);
route.get('/verify-otp', AuthController.otpPage);
route.post('/verify-otp', AuthController.verifyOtp);
route.get('/logout', AuthController.logout);

// User options page
route.get('/user-options', requireUserAuth, (req, res) => {
  res.render('user-options', { user: { name: req.session.userName } });
});

// For user
route.post('/user/resolve/:id', requireUserAuth, FrontController.resolveByUser);

// For technician
route.post('/technician/resolve/:id', requireTechnicianAuth, FrontController.resolveByTechnician);

// For admin to close
route.post('/admin/close/:id', requireAdminAuth, FrontController.closeComplaint);



// Existing page: report fault (lodge complaint)
route.get('/report-fault', requireUserAuth, FrontController.reportFault);
route.post('/report-fault', requireUserAuth, FrontController.submitFault);

// User complaint dashboard (implemented)
route.get('/complaint-dashboard', requireUserAuth, async (req, res) => {
  try {
    const [faults] = await pool.query(
      'SELECT id, DATE_FORMAT(created_at, "%Y-%m-%d") AS date, description, status, assignedTechnician, assignedTechnicianName, isClosed FROM faults WHERE lodged_by_user_id = ?',
      [req.session.userId]
    );

    


    res.render('complaint-dashboard', { faults });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading your complaints.');
  }
});




// Admin dashboard
route.get('/admin/dashboard',  requireAdminAuth, FrontController.adminDashboard);
route.post('/admin/assign-technician/:id', FrontController.assignTechnician);

route.get('/technician-dashboard', requireTechnicianAuth, FrontController.technicianDashboard);


// API
route.get('/api/faults', FaultController.listFaults);

module.exports = route;

