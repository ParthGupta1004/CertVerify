const mongoose = require('mongoose');
const Certificate = require('./models/Certificate');
const { cloudinary } = require('./config/cloudinary');
require('dotenv').config();

const getSignedUrl = (publicId, version, fallbackUrl) => {
    if (!publicId) return fallbackUrl;
    try {
        return cloudinary.url(publicId, {
            secure: true,
            sign_url: true,
            version: version || undefined
        });
    } catch (err) {
        return fallbackUrl;
    }
};

const checkSignedUrls = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const cert = await Certificate.findOne({ publicId: 'certificates/uqzx12oxpltoafxr1p3f' });
        if (cert) {
            const signedUrl = getSignedUrl(cert.publicId, cert.version, cert.fileUrl);
            console.log(`Signed URL (v${cert.version}): ${signedUrl}`);
        }
        process.exit(0);
    } catch (err) {
        process.exit(1);
    }
};

checkSignedUrls();
