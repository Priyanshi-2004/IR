const dotenv = require('dotenv').config();

module.exports = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI,
    SECRET_KEY: process.env.SECRET_KEY,
    EMAIL_ID: (process.env.EMAIL_ID || '').trim(),
    SENDGRID_API_KEY: (process.env.SENDGRID_API_KEY || process.env.RESEND_API_KEY || '').trim(),
    RESEND_API_KEY: (process.env.RESEND_API_KEY || '').trim()
}