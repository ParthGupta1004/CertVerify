const mongoose = require('mongoose');
const Certificate = require('./models/Certificate');
require('dotenv').config();

const checkCertificates = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
        const certificates = await Certificate.find({});
        console.log('Found', certificates.length, 'certificates');
        certificates.forEach(cert => {
            console.log(`ID: ${cert._id}, Title: ${cert.title}, fileUrl: ${cert.fileUrl}`);
        });
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkCertificates();
