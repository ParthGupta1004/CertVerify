module.exports = function (requiredRole) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ msg: 'No token, authorization denied' });
        }
        if (req.user.role !== requiredRole) {
            return res.status(403).json({ msg: 'Access Denied: You do not have the required permissions' });
        }
        next();
    };
};
