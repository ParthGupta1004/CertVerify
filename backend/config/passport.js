const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/api/auth/google/callback",
    passReqToCallback: true,
  },
  async (req, accessToken, refreshToken, profile, done) => {
    try {
        const selectedRole = req.session?.selectedRole;
        const email = profile.emails[0].value;
        const adminEmail = process.env.EMAIL_USER || 'parthgupta5797@gmail.com';
        
        let user = await User.findOne({ email });

        if (!user) {
            if (!['student', 'verifier'].includes(selectedRole)) {
                return done(null, false, { message: 'Invalid role selection' });
            }

            user = new User({
                name: profile.displayName,
                email: email,
                role: (email === adminEmail) ? 'admin' : selectedRole
            });
            await user.save();
        } else if (email === adminEmail && user.role !== 'admin') {
            // Force admin role if it's the admin email but role is different
            user.role = 'admin';
            await user.save();
        }

        if (req.session) {
            delete req.session.selectedRole;
        }

        return done(null, user);
    } catch (err) {
        console.error(err);
        return done(err, null);
    }
  }
));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  const user = await User.findById(id);
  done(null, user);
});
