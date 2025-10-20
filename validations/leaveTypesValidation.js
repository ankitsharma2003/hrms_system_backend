import Joi from "joi";

export const createLeaveTypeSchema = Joi.object({
  typeName: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .required()
    .messages({
      "string.empty": "Leave type name is required.",
      "string.min": "Leave type name must be at least 3 characters long.",
      "string.max": "Leave type name must not exceed 50 characters.",
      "any.required": "Leave type name is mandatory."
    }),

  shortCode: Joi.string()
    .trim()
    .max(10) // DB allows varchar(10)
    .required()
    .messages({
      "string.empty": "Short code is required.",
      "string.max": "Short code must not exceed 10 characters.",
      "any.required": "Short code is mandatory."
    }),

  description: Joi.string()
    .trim()
    .max(500)
    .optional()
    .allow(null, "")
    .messages({
      "string.max": "Description must not exceed 500 characters."
    }),

  isActive: Joi.string()
    .valid("Y", "N")
    .default("Y")
    .messages({
      "any.only": "Status must be either 'Y' (Active) or 'N' (Inactive)."
    })
});



export const updateLeaveTypeSchema = Joi.object({
  typeName: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .optional()
    .messages({
      "string.base": "Invalid type: Leave type name must be a string.",
      "string.empty": "Leave type name cannot be empty. Please provide a valid name.",
      "string.min": "Leave type name is too short. Minimum 3 characters required.",
      "string.max": "Leave type name is too long. Maximum allowed is 50 characters."
    }),

  shortCode: Joi.string()
    .trim()
    .max(10)
    .optional()
    .messages({
      "string.base": "Invalid type: Short code must be a string.",
      "string.empty": "Short code cannot be empty. Please provide a valid code.",
      "string.max": "Short code must not exceed 10 characters."
    }),

  description: Joi.string()
    .trim()
    .max(500)
    .optional()
    .allow(null, "")
    .messages({
      "string.base": "Invalid type: Description must be text.",
      "string.max": "Description is too long. Maximum allowed is 500 characters."
    }),

  isActive: Joi.string()
    .valid("Y", "N")
    .optional()
    .messages({
      "any.only": "Invalid value: Status must be 'Y' (Active) or 'N' (Inactive)."
    })
}).min(1) // 👈 Ensures at least one field is provided in update
  .messages({
    "object.min": "At least one field must be updated. Nothing to change."
  });
