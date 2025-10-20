import Joi from "joi";

export const createDepartmentSchema = Joi.object({
  departmentName: Joi.string().trim().min(2).max(100).required().messages({
    "string.empty": "Department name is required",
    "string.min": "Department name must be at least 3 characters",
    "string.max": "Department name must be less than 100 characters",
    "any.required": "Department name is required"
  }),
  departmentDesc: Joi.string().max(255).allow("").optional(),
  isActive: Joi.string().valid("Y", "N").required().messages({
    "any.only": "isActive must be 'Y' or 'N'"
  })
});

export const updateDepartmentSchema = Joi.object({
  departmentName: Joi.string().trim().min(3).max(100).optional(),
  departmentDesc: Joi.string().max(255).allow("").optional(),
  isActive: Joi.string().valid("Y", "N").optional()
});
