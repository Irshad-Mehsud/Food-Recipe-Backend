import jwt from 'jsonwebtoken';
import { createUser,getAllUsers,findAdmin } from '../services/userservices.js';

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

const getAllUsersController = async (req, res)=>{
    try {
        const users = await getAllUsers();
        res.status(200).json({
            users,
            message: "Fetched all Users successfully"
        })

    } catch (error) {
        res.status(500).json({
            message: "Server Error", 
            error: error.message
        });
    }
}

const findAdminController = async (req,res)=>{
    try{
         const admin = await findAdmin();
            res.status(200).json({
                admin,
                message: "Fetched Admin successfully"
            })
    }catch(error){
        res.status(500).json({
            message: "Server Error", 
            error: error.message
        });
}};

export { postController, getAllUsersController, findAdminController };
