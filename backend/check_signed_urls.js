const mongoose = require('mongoose');
const Certificate = require('./models/Certificate');
const { cloudinary } = require('./config/cloudinary');
require('dotenv').config();

const getSignedUrl = (publicId, fallbackUrl) => {
    if (!publicId) return fallbackUrl;
    try {
        return cloudinary.url(publicId, {
            secure: true,
            sign_url: true,
            resource_type: 'auto'
        });
    } catch (err) {
        return fallbackUrl;
    }
};

const checkSignedUrls = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
        
        const certificates = await Certificate.find({});
        console.log(`Found ${certificates.length} certificates`);
        
        for (const cert of certificates) {
            const signedUrl = getSignedUrl(cert.publicId, cert.fileUrl);
            console.log(`Cert ${cert._id}: publicId = ${cert.publicId}`);
            console.log(`Signed URL: ${signedUrl}`);
            console.log('---');
        }
        
        process.exit(0);
    } catch (err) {
        console.error('Check failed:', err);
        process.exit(1);
    }
};

checkSignedUrls();
