const mongoose = require('mongoose');
const Certificate = require('./models/Certificate');
require('dotenv').config();

const migrateCertificates = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
        
        const certificates = await Certificate.find({});
        console.log(`Found ${certificates.length} certificates to check for versioning`);
        
        for (const cert of certificates) {
            if (cert.fileUrl && cert.fileUrl.includes('cloudinary.com')) {
                const parts = cert.fileUrl.split('/');
                const uploadIndex = parts.indexOf('upload');
                if (uploadIndex !== -1 && parts.length > uploadIndex + 2) {
                    // Extract version (it's the next part after 'upload')
                    const versionPart = parts[uploadIndex + 1];
                    if (versionPart.startsWith('v')) {
                        const version = versionPart.substring(1); // remove 'v'
                        console.log(`Updating Cert ${cert._id}: version = ${version}`);
                        cert.version = version;
                        await cert.save();
                    }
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
