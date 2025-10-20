import { error as errorResponse } from "../utils/responseUtil.js";
import StatusCodes from "../constants/statusCodes.js";

export default function validateRequest(schema) {
  return (req, res, next) => {
    const { error: validationError, value } = schema.validate(req.body, {
      abortEarly: false,
      allowUnknown: false,
      stripUnknown: true
    });

    if (validationError) {
      // Build clean messages like "roleName is required"
      const messages = validationError.details.map(err => {
        const field = err.context?.label || err.context?.key || "field";
        // For required errors
        if (err.type === "any.required" || err.type === "string.empty") {
          return `${field} is required`;
        }
        // For custom messages (like min/max/enum)
        return err.message.replace(/"/g, "");
      });

      return errorResponse(res, StatusCodes.BAD_REQUEST, messages.join(", "));
    }

    req.body = value;
    next();
  };
}
