const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const verifier = await User.findOneAndUpdate(
            { email: 'verifier@example.com' },
            { name: 'Test Verifier', role: 'verifier' },
            { upsert: true, new: true }
        );

        const admin = await User.findOneAndUpdate(
            { email: 'parthgupta5797@gmail.com' },
            { name: 'Parth Gupta', role: 'admin' },
            { upsert: true, new: true }
        );

        console.log('Verifier seeded:', verifier);
        console.log('Admin seeded:', admin);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seed();
