const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Certificate = require('../models/Certificate');
const multer = require('multer');
const User = require('../models/User');

const { storage, cloudinary } = require('../config/cloudinary');

// Multer configured with Cloudinary storage
const upload = multer({ storage });

// Helper to sign URLs
const getSignedUrl = (cloudinaryId, version, fallbackUrl) => {
    if (!cloudinaryId) return fallbackUrl;
    try {
        return cloudinary.url(cloudinaryId, {
            secure: true,
            sign_url: true,
            version: version || undefined
        });
    } catch (err) {
        return fallbackUrl;
    }
};

router.post('/upload', auth, upload.single('file'), async (req, res) => {
    try {
        const { title, organization, verifierEmail } = req.body;
        
        // Find Verifier by Email
        const verifier = await User.findOne({ email: verifierEmail, role: 'verifier' });
        
        if (!verifier) {
            return res.status(404).json({ msg: 'Verifier not found with this email' });
        }

        if (!req.file) {
            return res.status(400).json({ msg: 'Please upload a file' });
        }

        const newCertificate = new Certificate({
            studentId: req.user.id,
            title,
            organization,
            verifierEmail,
            verifierId: verifier._id,
            fileUrl: req.file.path.replace('http:', 'https:'), // Cloudinary secure_url (ensuring https)
            cloudinaryId: req.file.filename, // Store unique Cloudinary filename
            version: req.file.version || undefined, // Store version
            status: 'pending'
        });

        await newCertificate.save();
        
        // Send Email Notification
        const { sendNotification } = require('../utils/mailService');
        // Fetch student name from req.user
        const student = await User.findById(req.user.id);
        
        // Off-load email sending as it doesn't need to block response
        sendNotification(verifierEmail, student.name, title, organization);

        res.json(newCertificate);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.get('/my', auth, async (req, res) => {
    try {
        const certs = await Certificate.find({ studentId: req.user.id });
        
        // Return signed URLs
        const signedCerts = certs.map(cert => ({
            ...cert._doc,
            fileUrl: getSignedUrl(cert.cloudinaryId, cert.version, cert.fileUrl)
        }));
        
        res.json(signedCerts);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

router.get('/verify/:id', async (req, res) => {
    try {
        const cert = await Certificate.findOne({ publicId: req.params.id })
            .populate('studentId', 'name')
            .populate('verifierId', 'name');
            
        if (!cert) return res.status(404).json({ msg: 'Certificate not found' });
        
        // Return signed URL
        const signedCert = {
            ...cert._doc,
            fileUrl: getSignedUrl(cert.cloudinaryId, cert.version, cert.fileUrl)
        };
        
        res.json(signedCert);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;

