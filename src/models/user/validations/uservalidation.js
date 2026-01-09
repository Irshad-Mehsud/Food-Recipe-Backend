import Joi from "joi";

const userValidation = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(50).required()
      .messages({
        "string.empty": "Name is required",
        "string.min": "Name must be at least 3 characters",
      }),
    email: Joi.string().email().required()
      .messages({
        "string.email": "Please provide a valid email",
        "string.empty": "Email is required",
      }),
    password: Joi.string().min(6).required()
      .messages({
        "string.min": "Password must be at least 6 characters",
        "string.empty": "Password is required",
      }),
    role: Joi.string().valid("admin", "chef", "user").optional()
      .messages({
        "any.only": "Role must be admin, chef, or user",
      }),
  });

  return schema.validate(data, { abortEarly: false }); // Returns all errors at once
};

export default userValidation;
