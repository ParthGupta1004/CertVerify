const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const User = require('../models/User');
const Certificate = require('../models/Certificate');

router.get('/users', auth, admin, async (req, res) => {
    try {
        const users = await User.find().select('name email role').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

router.put('/promote/:id', auth, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        user.role = 'verifier';
        await user.save();

        res.json({
            msg: 'User promoted to verifier',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

router.get('/certificates', auth, admin, async (req, res) => {
    try {
        const certificates = await Certificate.find()
            .populate('studentId', 'name email')
            .populate('verifierId', 'name email')
            .sort({ createdAt: -1 });
        res.json(certificates);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

router.delete('/certificate/:id', auth, admin, async (req, res) => {
    try {
        const certificate = await Certificate.findByIdAndDelete(req.params.id);
        if (!certificate) {
            return res.status(404).json({ msg: 'Certificate not found' });
        }
        res.json({ msg: 'Certificate removed' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

router.delete('/user/:id', auth, admin, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.json({ msg: 'User removed successfully' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
