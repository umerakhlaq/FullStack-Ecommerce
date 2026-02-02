const checkRole = (roles) => {
    return (req, res, next) => {
        try {
            if (!req.user || !roles.includes(req.user.role)) {
                throw new Error("Access Denied: Insufficient Permissions");
            }
            next();
        } catch (error) {
            res.status(403).json({ message: "Forbidden", error: error.message });
        }
    };
};

module.exports = {
    checkRole
};
 
// rbac = Role-Based Access Control