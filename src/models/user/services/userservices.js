import User from "../scemamodel/index.js";
import bcrypt from "bcryptjs";
import userValidation from "../validations/uservalidation.js";

const createUser = async (userData) => {
  const { password, role } = userData;

  // Double-check for restricted roles before creating
  const restrictedRoles = ["admin", "chef"];
  if (restrictedRoles.includes(role?.toLowerCase())) {
    const existingRole = await User.findOne({
      role: { $regex: new RegExp(`^${role}$`, "i") },
    });

    if (existingRole) {
      throw new Error(`A ${role} already exists.`);
    }
  }

  const { error } = userValidation(userData);
  if (error) {
    throw new Error(error.details.map((err) => err.message).join(", "));
  }

  const { name, email } = userData;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("Email already in use");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({
    name,
    email,
    password: hashedPassword,
    role,
  });
  return await newUser.save();
};

const getAllUsers = async ()=>{
  return await User.find({});
}

const findAdmin = async ()=>{
  return await User.findOne({role:"admin"});
}


export { createUser, getAllUsers, findAdmin };