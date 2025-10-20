import { Tables, TablesId } from "../constants/tables.js";
import StatusCodes from '../constants/statusCodes.js';
import { getRecordById } from "../utils/dbHelper.js";

export const isAdminMiddleware = async (req, res, next) => {
  const { roleId } = req.user;

  try {
    const role = await getRecordById(Tables.role, TablesId.roleId, roleId);

    if (!role || role.role_name!== "Admin") {
      return res.status(StatusCodes.FORBIDDEN).json({status: false, message: "Access denied. Admins only."});
    }

    next();
  } catch (err) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ status: false, message: "Failed to verify role"});
  }
};
