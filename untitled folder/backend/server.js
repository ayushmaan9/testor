/* /backend/server.js */

// This file runs on your Render.com backend server
// It's a simple Express API to capture leads and send them via email

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config(); // Use environment variables

const app = express();
const port = process.env.PORT || 3001;

// --- Middleware ---
// Enable CORS for all requests (so your GoDaddy site can talk to this)
app.use(cors());
// Parse incoming JSON data
app.use(express.json());

// --- Nodemailer Setup ---
// Configure your email transporter using environment variables
// IMPORTANT: You must set these variables in your Render.com dashboard
// Use "App Passwords" if you're using a Gmail account
const transporter = nodemailer.createTransport({
  service: 'gmail', // Or your email provider
  auth: {
    user: process.env.EMAIL_USER, // Your email address
    pass: process.env.EMAIL_PASS, // Your email password or App Password
  },
});

// --- API Endpoint ---
app.post('/api/lead', (req, res) => {
  console.log('Received new lead:', req.body);

  const { name, email, phone, service, message, formSource } = req.body;

  // Basic validation
  if (!name || !email || !phone) {
    return res.status(400).json({ message: 'Missing required fields: name, email, and phone' });
  }

  // Email content
  const mailOptions = {
    from: `"${name} (Website)" <${process.env.EMAIL_USER}>`, // Sender
    to: process.env.LEAD_RECIPIENT_EMAIL, // Your business email where you receive leads
    subject: `New Lead from ${formSource}: ${name}`,
    html: `
      <h2>New Website Lead</h2>
      <p><strong>Source Form:</strong> ${formSource || 'N/A'}</p>
      <hr>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Service Interested In:</strong> ${service || 'N/A'}</p>
      <p><strong>Message:</strong></p>
      <p>${message || 'No message provided.'}</p>
    `,
  };

  // Send the email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      return res.status(500).json({ message: 'Error sending email', error: error.message });
    }
    
    console.log('Email sent:', info.response);
    res.status(200).json({ message: 'Lead received and email sent successfully' });
  });
});

// Health check endpoint (for Render to know the server is running)
app.get('/', (req, res) => {
  res.send('Rayvaanah Realtors API is running!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});