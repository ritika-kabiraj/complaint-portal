const nodemailer = require('nodemailer');
require('dotenv').config(); // load env variables

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendOTP(to, otp) {
  const mailOptions = {
    from: `"REIL Complaint Portal" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: 'Your OTP for REIL Complaint Portal',
    text: `Your OTP is: ${otp}`
  };

  await transporter.sendMail(mailOptions);
}

module.exports = sendOTP;
