import Joi from "joi";

export const createRoleSchema = Joi.object({
  roleName: Joi.string().trim().min(3).max(50).required().messages({
    "string.empty": "Role name is required",
    "string.min": "Role name must be at least 3 characters",
    "string.max": "Role name must be less than 50 characters",
    "any.required": "Role name is required"
  }),
  description: Joi.string().max(255).allow("").optional(),
  isActive: Joi.string().valid("Y", "N").required().messages({
    "any.only": "isActive must be 'Y' or 'N'"
  })
});

export const updateRoleSchema = Joi.object({
  roleId: Joi.number().integer().positive().required().messages({
    "number.base": "roleId must be a number",
    "number.positive": "roleId must be a positive number",
    "any.required": "roleId is required"
  }),
  roleName: Joi.string().trim().min(3).max(50).optional(),
  description: Joi.string().max(255).allow("").optional(),
  isActive: Joi.string().valid("Y", "N").optional()
});
