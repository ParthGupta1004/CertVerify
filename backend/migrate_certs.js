const mongoose = require('mongoose');
const Certificate = require('./models/Certificate');
require('dotenv').config();

const migrateCertificates = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
        
        const certificates = await Certificate.find({ publicId: { $exists: false } });
        console.log(`Found ${certificates.length} certificates to migrate`);
        
        for (const cert of certificates) {
            if (cert.fileUrl && cert.fileUrl.includes('cloudinary.com')) {
                // Extract public_id from URL
                // Format: https://res.cloudinary.com/<cloud_name>/image/upload/v<version>/<public_id>.<ext>
                const parts = cert.fileUrl.split('/');
                const uploadIndex = parts.indexOf('upload');
                if (uploadIndex !== -1 && parts.length > uploadIndex + 2) {
                    // Skip 'upload' and 'v<version>'
                    const publicIdWithExt = parts.slice(uploadIndex + 2).join('/');
                    const publicId = publicIdWithExt.substring(0, publicIdWithExt.lastIndexOf('.'));
                    
                    console.log(`Updating Cert ${cert._id}: publicId = ${publicId}`);
                    cert.publicId = publicId;
                    await cert.save();
                }
            }
        }
        
        console.log('Migration complete');
        process.exit(0);
    } catch (err) {
        console.error('Migration failed:', err);
        process.exit(1);
    }
};

migrateCertificates();
