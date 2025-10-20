import Joi from "joi";

export const registerSchema = Joi.object({
  firstName: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required()
    .messages({
      "string.empty": "Please enter your first name",
      "string.min": "First name should have at least 3 characters",
      "string.max": "First name should not be longer than 100 characters",
    }),

  lastName: Joi.string()
    .trim()
    .max(100)
    .allow(null, "")
    .messages({
      "string.max": "Last name should not be longer than 100 characters",
    }),

  email: Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.empty": "Please provide your email address",
      "string.email": "That doesn’t look like a valid email address",
    }),

  phoneNumber: Joi.string()
    .pattern(/^[0-9]{10,15}$/)
    .required()
    .messages({
      "string.empty": "Please provide your phone number",
      "string.pattern.base":
        "Phone number should contain only digits and be 10 to 15 characters long",
    }),

  passwordHash: Joi.string()
    .min(8)
    .max(64)
    .pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/)
    .required()
    .messages({
      "string.empty": "Please set a password",
      "string.min": "Password must be at least 8 characters long",
      "string.max": "Password must not be longer than 64 characters",
      "string.pattern.base":
        "Password must include at least one uppercase letter, one number, and one special character",
    }),

  departmentId: Joi.number()
    .integer()
    .positive()
    .allow(null)
    .messages({
      "number.base": "Department ID must be a number",
      "number.positive": "Department ID must be a positive number",
    }),

  designationId: Joi.number()
    .integer()
    .positive()
    .allow(null)
    .messages({
      "number.base": "Designation ID must be a number",
      "number.positive": "Designation ID must be a positive number",
    }),

  roleId: Joi.number()
    .integer()
    .positive()
    .allow(null)
    .messages({
      "number.base": "Role ID must be a number",
      "number.positive": "Role ID must be a positive number",
    }),

  managerId: Joi.number()
    .integer()
    .positive()
    .allow(null)
    .messages({
      "number.base": "Manager ID must be a number",
      "number.positive": "Manager ID must be a positive number",
    }),

  dob: Joi.date()
    .less("now")
    .required()
    .messages({
      "date.base": "Please enter a valid date of birth",
      "date.less": "Date of birth must be in the past",
      "any.required": "Date of birth is required",
    }),

  doj: Joi.date()
    .less("now")
    .required()
    .messages({
      "date.base": "Please enter a valid date of joining",
      "date.less": "Date of joining cannot be in the future",
      "any.required": "Date of joining is required",
    }),

  employmentType: Joi.string()
    .valid("full_time", "part_time", "contract", "intern")
    .default("full_time")
    .messages({
      "any.only":
        "Employment type must be one of: full-time, part-time, contract, or intern",
    }),

  status: Joi.string()
    .valid("active", "inactive", "terminated", "resigned")
    .default("active")
    .messages({
      "any.only":
        "Status must be one of: active, inactive, terminated, or resigned",
    }),

  isVerified: Joi.string()
    .valid("Y", "N")
    .default("N")
    .messages({
      "any.only": "Verification flag must be either 'Y' or 'N'",
    }),
});


export const updateUserSchema = Joi.object({
  firstName: Joi.string().trim().min(2).max(100).optional(),
  lastName: Joi.string().trim().max(100).allow(null, "").optional(),

  email: Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } })
    .optional(),

  phoneNumber: Joi.string()
    .pattern(/^[0-9]{10,15}$/)
    .optional(),

  password: Joi.string()
    .min(8)
    .max(64)
    .pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/)
    .optional(),

  departmentId: Joi.number().integer().positive().allow(null).optional(),
  designationId: Joi.number().integer().positive().allow(null).optional(),
  roleId: Joi.number().integer().positive().allow(null).optional(),
  managerId: Joi.number().integer().positive().allow(null).optional(),

  dob: Joi.date().less("now").optional(),
  doj: Joi.date().less("now").optional(),
  dateOfExit: Joi.date().greater(Joi.ref("doj")).allow(null).optional(),

  employmentType: Joi.string()
    .valid("full_time", "part_time", "contract", "intern")
    .optional(),

  status: Joi.string()
    .valid("active", "inactive", "terminated", "resigned")
    .optional(),

  isVerified: Joi.string().valid("Y", "N").optional(),
});
