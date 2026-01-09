import jwt from 'jsonwebtoken';
import { createUser } from '../services/userservices.js';

const postController = async(req, res) => {
    try {
        const user = await createUser(req.body);
        
        const token = jwt.sign(
            { email: user.email, role: user.role, userId: user._id }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );
        
        res.status(201).json({
            user,
            token,
            message: "User created successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error", 
            error: error.message
        });
    }
};

export { postController };
