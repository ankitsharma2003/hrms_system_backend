import {
  getRecordByName,
  insertAuditLog,
  insertRecord
} from "../utils/dbHelper.js";
import { success, error } from "../utils/responseUtil.js";
import StatusCodes from "../constants/statusCodes.js";
import Messages from "../constants/messages.js";
import { Log, Tables } from "../constants/tables.js";
import asyncHandler from "../utils/asyncHandlerUtil.js";
import { comparePassword, hashPassword } from '../utils/hashUtil.js';
import { generateAccessToken } from "../utils/jwt.js";

export const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, phoneNumber, passwordHash, departmentId, 
    designationId, roleId, managerId, dob, doj, employmentType, 
    status, isVerified } = req.body;

    const existEmail = await getRecordByName(Tables.user, "email", email);

    if(existEmail) {
      return error(res, StatusCodes.CONFLICT, Messages.NAME);
    }

    const existPhone = await getRecordByName(Tables.user, "phone_number", phoneNumber);

    if(existPhone) {
      return error(res, StatusCodes.CONFLICT, Messages.NAME);
    }

    const hashedPassword = await hashPassword(passwordHash);

    const data = {
      first_name : firstName,
      last_name : lastName,
      email : email,
      phone_number : phoneNumber,
      password_hash : hashedPassword,
      department_id : departmentId,
      designation_id : designationId,
      role_id : roleId,
      manager_id : managerId,
      date_of_birth : dob,
      date_of_joining : doj,
      employment_type : employmentType,
      status : status,
      is_verified : isVerified,
    }

    const inserted = await insertRecord(Tables.user, data);
    if(inserted) {
      await insertAuditLog(Tables.user, inserted.insertId, Log.INSERT, null, data, req.id);
      return success(res, StatusCodes.CREATED, Messages.CREATED, 1);
    } else {
      return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED)
    };
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await getRecordByName(Tables.user, "email", email);

  if (!user) {
    return error(res, StatusCodes.UNAUTHORIZED, Messages.AUTH.LOGIN_FAILED);
  }

  const validPassword = await comparePassword(password, user.password_hash);
  if (!validPassword) {
    return error(res, StatusCodes.UNAUTHORIZED, Messages.AUTH.LOGIN_FAILED);
  }

  if (user.is_verified !== "Y") {
    return error(res, StatusCodes.FORBIDDEN, Messages.AUTH.NOT_VERIFIED);
  }

  if (user.status !== "active") {
    return error(res, StatusCodes.FORBIDDEN, Messages.AUTH.INACTIVE);
  }

  const accessToken = generateAccessToken(user);
  const expiresIn = 60 * 60 * 24;

  await insertAuditLog(Tables.user, user.user_id, Log.INSERT, null, 
{ ip: req.ip, userAgent: req.headers['user-agent'] }, 
    req.id
  );

      return res.status(200).cookie("accessToken", accessToken, {
        httpOnly: false,
        secure: true,
        sameSite: "strict",
        maxAge: 2 * 24 * 60 * 60 * 1000
    }).json({
        success: true,
        message: Messages.AUTH.LOGIN_SUCCESS,
        data: {
            role_id: user.role_id,
            phone_number: user.phone_number,
            email: user.email,
            idToken: accessToken,
            expiresIn
        }
    });
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  await insertAuditLog(Tables.user, req.user?.userId, Log.LOGOUT, null, null, req.id);

  return success(res, StatusCodes.OK, "Logged out successfully", 1);
});
