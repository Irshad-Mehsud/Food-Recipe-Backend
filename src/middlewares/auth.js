import jwt from 'jsonwebtoken';
import User from '../models/user/schema/userschema.js';

// Optional authentication - sets req.user if token exists
export const authenticate = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        
        if (!token) {
            req.user = null;
            return next();
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
        
    } catch (error) {
        req.user = null;
        next();
    }
};

// Required authentication - blocks if no valid token
export const requireAuth = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        
        if (!token) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
        
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

// Role-based access control
export const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `Access denied. Requires: ${allowedRoles.join(' or ')}`
            });
        }
        next();
    };
};

// Validate role during registration
export const authorizeRoleRegistration = async (req, res, next) => {
    try {
        const { role } = req.body;
        const restrictedRoles = ['admin', 'chef'];
        const normalizedRole = role ? role.toLowerCase() : 'user';

        // Allow non-restricted roles
        if (!restrictedRoles.includes(normalizedRole)) {
            req.body.role = normalizedRole;
            return next();
        }

        // Check if restricted role already exists
        const existingRole = await User.findOne({ 
            role: { $regex: new RegExp(`^${normalizedRole}$`, 'i') }
        });
        
        if (existingRole) {
            return res.status(409).json({
                message: `A ${normalizedRole} already exists. Only one ${normalizedRole} allowed.`
            });
        }

        // Verify admin authentication for restricted roles
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({
                message: `Only admins can create ${normalizedRole} accounts.`
            });
        }

        req.body.role = normalizedRole;
        next();

    } catch (error) {
        return res.status(500).json({
            message: "Authorization error",
            error: error.message
        });
    }
};
