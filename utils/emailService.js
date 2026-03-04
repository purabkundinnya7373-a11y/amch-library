const nodemailer = require('nodemailer');
const logger = require('./logger');

const sendEmail = async (options, retries = 1) => {
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: process.env.EMAIL_PORT == 465, // true for 465, false for other ports
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
        from: `"AMCH Library" <${process.env.EMAIL_USER}>`,
        to: options.email,
        subject: options.subject,
        text: options.message,
        html: options.html,
    };

    try {
        await transporter.sendMail(mailOptions);
        logger.info(`Email sent successfully to ${options.email}`);
    } catch (err) {
        if (retries > 0) {
            logger.warn(`Email failed to ${options.email}, retrying... (${retries} retries left)`);
            return await sendEmail(options, retries - 1);
        }
        logger.error(`Email failed to ${options.email} after retries: ${err.message}`);
        throw err;
    }
};

module.exports = sendEmail;
