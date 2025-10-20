import jwt from "jsonwebtoken";
import "dotenv/config.js";

export const generateAccessToken = (payload) => {
  try {
    return jwt.sign(
      payload,
      process.env.JWT_ACCESS_SECRET,
      {
        expiresIn: process.env.JWT_ACCESS_EXPIRE || "1h",
        algorithm: "HS256",
      }
    );
  } catch (error) {
    console.error("Error generating token:", error);
    throw new Error("Token generation failed");
  }
};
