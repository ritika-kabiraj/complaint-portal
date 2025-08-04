const pool = require('../db/db');
const crypto = require('crypto');

class AuthController {
  // Render login page
  static loginPage(req, res) {
    const role = req.query.role || 'user';
    let heading = 'Login';

    if (role === 'admin') heading = 'Admin Login';
    else if (role === 'technician') heading = 'Technician Login';
    else heading = 'User Login';

    res.render('login', { heading, role });
  }

  // Handle login form (phone + email), send OTP to email
  static async login(req, res) {
    const { phone, email, role = 'user' } = req.body;

    try {
      const [rows] = await pool.query(
        'SELECT * FROM users WHERE phone = ? AND role = ?',
        [phone, role]
      );

      if (rows.length === 0) {
        return res.send('No user found with this phone number and role.');
      }

      const user = rows[0];

      // Generate OTP
      const otp = crypto.randomInt(100000, 999999).toString();
      console.log(`Generated OTP for ${phone}: ${otp}`);

      // Store user info and OTP in session
      req.session.pendingUser = {
        id: user.id,
        role: user.role,
        name: user.name,
        email: email
      };
      req.session.otp = otp;
      req.session.otpGeneratedAt = Date.now();

      // Send OTP via email
      const sendOTP = require('../utils/sendMail'); // Adjust path if needed
      await sendOTP(email, otp);

      res.render('verify-otp', { message: `OTP sent to ${email}` });

    } catch (error) {
      console.error(error);
      res.status(500).send('Server error while processing login.');
    }
  }

  // Render OTP verification page
  static otpPage(req, res) {
    if (!req.session.pendingUser) return res.redirect('/login');
    res.render('verify-otp', { message: null });
  }

  // Verify OTP
  static verifyOtp(req, res) {
    const userOtp = req.body.otp;
    const storedOtp = req.session.otp;
    const pendingUser = req.session.pendingUser;

    if (!pendingUser) return res.redirect('/login');

    const OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes
    const now = Date.now();

    if (now - req.session.otpGeneratedAt > OTP_EXPIRY_MS) {
      delete req.session.otp;
      delete req.session.otpGeneratedAt;
      delete req.session.pendingUser;
      return res.send('OTP expired. Please try logging in again.');
    }

    if (userOtp === storedOtp) {
      req.session.userId = pendingUser.id;
      req.session.userRole = pendingUser.role;
      req.session.userName = pendingUser.name;

      delete req.session.pendingUser;
      delete req.session.otp;
      delete req.session.otpGeneratedAt;

      if (pendingUser.role === 'user') {
        return res.redirect('/user-options');
      } else if (pendingUser.role === 'admin') {
        return res.redirect('/admin/dashboard');
      } else if (pendingUser.role === 'technician') {
        return res.redirect('/technician-dashboard');
      } else {
        return res.send('Unknown role after OTP verification.');
      }
    } else {
      return res.send('Invalid OTP. Please try again.');
    }
  }

  // Logout user
  static logout(req, res) {
    req.session.destroy(() => res.redirect('/'));
  }
}

// Role-based middlewares

function requireUserAuth(req, res, next) {
  if (!req.session || !req.session.userId || req.session.userRole !== 'user') {
    return res.redirect('/login');
  }
  next();
}

function requireTechnicianAuth(req, res, next) {
  if (!req.session || !req.session.userId || req.session.userRole !== 'technician') {
    return res.redirect('/login?role=technician');
  }
  next();
}

function requireAdminAuth(req, res, next) {
  if (!req.session || !req.session.userId || req.session.userRole !== 'admin') {
    return res.redirect('/login?role=admin');
  }
  next();
}

module.exports = {
  AuthController,
  requireUserAuth,
  requireAdminAuth,
  requireTechnicianAuth
};
