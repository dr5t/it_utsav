
import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.warn('MONGODB_URI is not defined in .env. Database features will not work.');
} else {
    mongoose.connect(MONGODB_URI)
        .then(() => console.log('Connected to MongoDB'))
        .catch(err => console.error('MongoDB connection error:', err));
}

const registrationSchema = new mongoose.Schema({
    studentName: String,
    email: String,
    phone: String,
    collegeId: String,
    virtualId: String,
    eventName: String,
    eventId: Number,
    amount: String,
    paymentId: String,
    date: String,
    time: String,
    status: { type: String, default: 'Registered' }
});

const Registration = mongoose.model('Registration', registrationSchema);
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

app.post('/api/register', async (req, res) => {
    const { student_name, virtual_id, event_name, to_email, amount, date, time, phone, collegeId, eventId, paymentId } = req.body;

    try {
        if (mongoose.connection.readyState === 1) {
            const newRegistration = new Registration({
                studentName: student_name,
                email: to_email,
                phone,
                collegeId,
                virtualId: virtual_id,
                eventName: event_name,
                eventId,
                amount,
                paymentId,
                date,
                time,
                status: 'Registered'
            });
            await newRegistration.save();
            console.log('✅ Registration saved to MongoDB');
        } else {
            console.warn('MongoDB not connected. Skipping DB save.');
        }
    } catch (dbError) {
        console.error('Error saving to MongoDB:', dbError);
    }
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: to_email,
        subject: `Registration Confirmed - IT UTSAV 4.0`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 10px;">
                <h2 style="color: #00f3ff; text-align: center; background: #030305; padding: 10px; border-radius: 5px;">IT UTSAV 4.0 Registration</h2>
                <p>Hello <strong>${student_name}</strong>,</p>
                <p>Your registration for <strong>${event_name}</strong> has been successfully confirmed!</p>
                
                <div style="background-color: #f9f9f9; padding: 15px; border-left: 5px solid #00f3ff; margin: 20px 0;">
                    <p><strong>Virtual ID Card No:</strong> <span style="font-size: 1.2em; font-weight: bold;">${virtual_id}</span></p>
                    <p><strong>Date:</strong> ${date}</p>
                    <p><strong>Time:</strong> ${time}</p>
                    <p><strong>Amount Paid:</strong> ₹${amount}</p>
                </div>

                <p>Please show this email or your Virtual ID at the venue entry.</p>
                
                <p style="margin-top: 30px; font-size: 0.9em; color: #666;">
                    Best Regards,<br>
                    <strong>Team IT Utsav</strong><br>
                    Uttaranchal University
                </p>
            </div>
        `
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error sending email:', error);
            res.status(500).json({ success: false, message: 'Failed to send email', error: error.message });
        } else {
            console.log('Email sent:', info.response);
            res.status(200).json({ success: true, message: 'Registration successful & Email sent' });
        }
    });
});

app.get('/api/registrations', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({ success: false, message: 'Database not connected' });
        }
        const registrations = await Registration.find().sort({ _id: -1 });
        res.status(200).json(registrations);
    } catch (error) {
        console.error('Error fetching registrations:', error);
        res.status(500).json({ success: false, message: 'Failed to fetch registrations' });
    }
});
app.post('/send-email', (req, res) => {
    const { student_name, to_email } = req.body;
    res.status(200).json({ success: true, message: 'Email logic moved to /api/register' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
