import Joi from "joi";

export const createLeaveSchema = Joi.object({
  userId: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      "number.base": "User ID must be a valid number.",
      "number.integer": "User ID must be an integer.",
      "number.positive": "User ID must be greater than zero.",
      "any.required": "User ID is required (links to employees)."
    }),

  leaveTypeId: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      "number.base": "Leave type ID must be a valid number.",
      "number.integer": "Leave type ID must be an integer.",
      "number.positive": "Leave type ID must be greater than zero.",
      "any.required": "Leave type is required."
    }),

  startDate: Joi.date()
    .required()
    .messages({
      "date.base": "Start date must be a valid date.",
      "any.required": "Start date is mandatory."
    }),

  endDate: Joi.date()
    .min(Joi.ref("startDate"))
    .required()
    .messages({
      "date.base": "End date must be a valid date.",
      "date.min": "End date cannot be before start date.",
      "any.required": "End date is mandatory."
    }),

  totalDays: Joi.number()
    .precision(2)
    .min(0.5)
    .max(365)
    .required()
    .messages({
      "number.base": "Total days must be a valid number.",
      "number.min": "Leave must be at least half a day.",
      "number.max": "Leave cannot exceed 365 days.",
      "any.required": "Total days is required."
    }),

  reason: Joi.string()
    .trim()
    .max(1000)
    .allow(null, "")
    .messages({
      "string.max": "Reason must not exceed 1000 characters."
    }),

  status: Joi.string()
    .valid("pending", "approved", "rejected", "cancelled")
    .default("pending")
    .messages({
      "any.only": "Status must be one of: pending, approved, rejected, or cancelled."
    }),

  approvedBy: Joi.number()
    .integer()
    .positive()
    .optional()
    .allow(null)
    .messages({
      "number.base": "Approved By must be a valid number (user ID).",
      "number.integer": "Approved By must be an integer.",
      "number.positive": "Approved By must be greater than zero."
    }),

  approvedAt: Joi.date()
    .optional()
    .allow(null)
    .messages({
      "date.base": "Approved At must be a valid date."
    }),

  rejectionReason: Joi.string()
    .trim()
    .max(500)
    .optional()
    .allow(null, "")
    .messages({
      "string.max": "Rejection reason must not exceed 500 characters."
    }),

  isActive: Joi.string()
    .valid("Y", "N")
    .default("Y")
    .messages({
      "any.only": "Active flag must be 'Y' or 'N'."
    })
});


export const updateLeaveSchema = Joi.object({
  userId: Joi.number()
    .integer()
    .positive()
    .optional()
    .messages({
      "number.base": "User ID must be a valid number.",
      "number.integer": "User ID must be an integer.",
      "number.positive": "User ID must be greater than zero."
    }),

  leaveTypeId: Joi.number()
    .integer()
    .positive()
    .optional()
    .messages({
      "number.base": "Leave type ID must be a valid number.",
      "number.integer": "Leave type ID must be an integer.",
      "number.positive": "Leave type ID must be greater than zero."
    }),

  startDate: Joi.date()
    .optional()
    .messages({
      "date.base": "Start date must be a valid date."
    }),

  endDate: Joi.date()
    .min(Joi.ref("startDate"))
    .optional()
    .messages({
      "date.base": "End date must be a valid date.",
      "date.min": "End date cannot be before start date."
    }),

  totalDays: Joi.number()
    .precision(2)
    .min(0.5)
    .max(365)
    .optional()
    .messages({
      "number.base": "Total days must be a valid number.",
      "number.min": "Leave must be at least half a day.",
      "number.max": "Leave cannot exceed 365 days."
    }),

  reason: Joi.string()
    .trim()
    .max(1000)
    .optional()
    .allow(null, "")
    .messages({
      "string.max": "Reason must not exceed 1000 characters."
    }),

  status: Joi.string()
    .valid("pending", "approved", "rejected", "cancelled")
    .optional()
    .messages({
      "any.only": "Status must be one of: pending, approved, rejected, or cancelled."
    }),

  approvedBy: Joi.number()
    .integer()
    .positive()
    .optional()
    .allow(null)
    .messages({
      "number.base": "Approved By must be a valid number (user ID).",
      "number.integer": "Approved By must be an integer.",
      "number.positive": "Approved By must be greater than zero."
    }),

  approvedAt: Joi.date()
    .optional()
    .allow(null)
    .messages({
      "date.base": "Approved At must be a valid date."
    }),

  rejectionReason: Joi.string()
    .trim()
    .max(500)
    .optional()
    .allow(null, "")
    .messages({
      "string.max": "Rejection reason must not exceed 500 characters."
    })
}).min(1).messages({
  "object.min": "At least one field must be provided to update the leave record."
});
