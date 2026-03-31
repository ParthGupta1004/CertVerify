const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');
const Certificate = require('../models/Certificate');
const QRCode = require('qrcode');
const { cloudinary } = require('../config/cloudinary');
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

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

const crypto = require('crypto');

router.get('/pending', auth, checkRole('verifier'), async (req, res) => {
    try {
        const certs = await Certificate.find({ 
            verifierId: req.user.id, 
            status: 'pending' 
        });
        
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

router.put('/approve/:id', auth, checkRole('verifier'), async (req, res) => {
    try {
        const { status } = req.body;
        const cert = await Certificate.findById(req.params.id);
        if (!cert) return res.status(404).json({ msg: 'Certificate not found' });

        // Map incoming 'verified' to 'approved' for backward compatibility
        const targetStatus = status === 'verified' ? 'approved' : status;

        if (!['approved', 'rejected'].includes(targetStatus)) {
            return res.status(400).json({ msg: 'Invalid status update' });
        }

        // Check ownership
        if (cert.verifierId.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'Unauthorized: You are not assigned to this certificate' });
        }

        cert.status = targetStatus;

        if (targetStatus === 'approved') {
            const publicId = crypto.randomUUID();
            const publicUrl = `${frontendUrl}/verify/${publicId}`;
            
            // Generate QR Code for approved certificates only.
            const qrCodeData = await QRCode.toDataURL(publicUrl);

            cert.publicId = publicId;
            cert.publicUrl = publicUrl;
            cert.qrCodeUrl = qrCodeData;
        } else {
            cert.publicId = undefined;
            cert.publicUrl = undefined;
            cert.qrCodeUrl = undefined;
        }

        await cert.save();
        res.json(cert);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
