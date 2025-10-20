import Joi from "joi";

export const designationSchema = Joi.object({
  departmentId: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      "number.base": "Please select a valid Department (must be a number).",
      "number.positive": "Department Id should be a positive value.",
      "any.required": "Department selection is required.",
    }),

  designationTitle: Joi.string()
    .trim()
    .max(100)
    .required()
    .messages({
      "string.base": "Designation Title should be text.",
      "string.empty": "Designation Title cannot be empty. Please enter a title.",
      "string.max": "Designation Title should not exceed 100 characters.",
      "any.required": "Designation Title is required.",
    }),

  designationDesc: Joi.string()
    .allow(null, "")
    .max(500)
    .messages({
      "string.base": "Designation Description should be text.",
      "string.max": "Designation Description should not exceed 500 characters.",
    }),

  isActive: Joi.string()
    .valid("Y", "N")
    .default("Y")
    .messages({
      "any.only": "Status must be either 'Y' (Active) or 'N' (Inactive).",
    }),
});

export const updateDesignationSchema = Joi.object({
  designationTitle: Joi.string()
    .trim()
    .max(100)
    .messages({
      "string.base": "Designation Title should be text.",
      "string.empty": "Designation Title cannot be empty. Please enter a title.",
      "string.max": "Designation Title should not exceed 100 characters.",
    }),

  designationDesc: Joi.string()
    .allow(null, "")
    .max(500)
    .messages({
      "string.base": "Designation Description should be text.",
      "string.max": "Designation Description should not exceed 500 characters.",
    }),

  isActive: Joi.string()
    .valid("Y", "N")
    .messages({
      "any.only": "Status must be either 'Y' (Active) or 'N' (Inactive).",
    }),
})
.min(1)
.messages({
  "object.min": "Please provide at least one field (Title, Description, or Status) to update.",
});

