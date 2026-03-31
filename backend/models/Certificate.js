const mongoose = require('mongoose');

const CertificateSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    fileUrl: { type: String, required: true },
    cloudinaryId: { type: String }, // Cloudinary public_id
    version: { type: String },  // Cloudinary version for signing
    verifierEmail: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    publicId: { type: String, unique: true, sparse: true },
    publicUrl: { type: String },
    qrCodeUrl: { type: String },
    verifierId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now },
});

CertificateSchema.index({ publicId: 1 }, { unique: true, sparse: true });

module.exports = mongoose.model('Certificate', CertificateSchema);
