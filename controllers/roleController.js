import {
  getAllRecords,
  insertRecord,
  getRecordById,
  deleteRecordById,
  updateRecordById,
  getRecordByName,
} from "../utils/dbHelper.js";
import { success, error } from "../utils/responseUtil.js";
import StatusCodes from "../constants/statusCodes.js";
import Messages from "../constants/messages.js";
import { Tables, TablesId } from "../constants/tables.js";
import asyncHandler from "../utils/asyncHandlerUtil.js";
import { v4 as uuidv4 } from "uuid";
import { getActiveRolesModel, getAllRoleModel, getAllRoleModels } from "../models/RoleModal.js";

export const createRole = asyncHandler(async (req, res) => {
  try {
    const { roleName, description, isActive } = req.body;

    const existingRole = await getRecordByName(Tables.role, "role_name", roleName );
    
    if (existingRole && existingRole.role_name === roleName) {
      return error(res, StatusCodes.CONFLICT, Messages.ALREADY_EXISTS);
    }

    const data = {
      public_id: uuidv4(),
      role_name: roleName,
      description,
      is_active: isActive,
    };

    const inserted = await insertRecord(Tables.role, data);

    if (inserted) {
      return success(res, StatusCodes.CREATED, Messages.CREATED);
    } else {
      return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
  } catch (err) {
    console.error('Create Role Error:', err);
    const status = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
    const message = err.message || 'Internal Server Error';
    return error(res, status, message);
  }
});

export const getAllRoles = asyncHandler(async (req, res) => {
  // 1️⃣ Apply pagination from query
  const { page, limit, offset } = applyPagination(req);

  // 2️⃣ Get data from DB
  const { data, total } = await getAllRoleModels(limit, offset);

  // 3️⃣ Send paginated response
  if (data.length === 0) {
    return success(res, StatusCodes.OK, Messages.NOT_FOUND, 0, []);
  }

  return success(
    res,
    StatusCodes.OK,
    Messages.FETCHED,
    data.length,
    formatPaginatedResponse(data, total, page, limit)
  );
});


export const getAllRole = asyncHandler(async (req, res) => {
  const result = await getAllRoleModel();

  if (result.length === 0) {
    return success(res, StatusCodes.OK, Messages.NOT_FOUND, result.length, result );
  }

  return success(res, StatusCodes.OK, Messages.FETCHED, result.length, result);
});

export const getRoleById = asyncHandler(async (req, res) => {
  const { roleId } = req.params;

  if (!roleId) {
    return error(res, StatusCodes.BAD_REQUEST, Messages.VALIDATION.MISSING_FIELDS);
  }

  const result = await getRecordById(Tables.role, TablesId.rolePublicId, roleId);

  if (!result) {
    return success(res, StatusCodes.OK, Messages.NOT_FOUND, []);
  }

  return success(res, StatusCodes.OK, Messages.FETCHED, 1, result);
});



export const updateRoleById = asyncHandler(async (req, res) => {
  const { roleName, description, isActive, roleId } = req.body;

  if (!roleId) {
    return error(res, StatusCodes.BAD_REQUEST, Messages.VALIDATION.MISSING_FIELDS);
  }

  const existing = await getRecordById(Tables.role, TablesId.roleId, roleId);

  if (!existing) {
    return success(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
  }

  const updatedData = {
    role_name: roleName || existing.role_name,
    description: description || existing.description,
    is_active: isActive || existing.is_active,
  };

  const updated = await updateRecordById(Tables.role, TablesId.roleId, roleId, updatedData);

  if (updated) {
    return success(res, StatusCodes.OK, Messages.UPDATED);
  }

  return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
});

export const deleteRoleById = asyncHandler(async (req, res) => {
  const { roleId } = req.params;

  if (!roleId) {
    return error(res, StatusCodes.BAD_REQUEST, Messages.VALIDATION.MISSING_FIELDS);
  }

  const deleted = await deleteRecordById(Tables.role, TablesId.roleId, roleId);

  if (!deleted || deleted.affectedRows === 0) {
    return success(res, StatusCodes.OK, Messages.NOT_FOUND);
  }

  return success(res, StatusCodes.OK, Messages.DELETED);
});

export const getActiveRoles = asyncHandler(async (req, res) => {
  const result = await getActiveRolesModel();

  if (result.length === 0) {
    return success(res, StatusCodes.OK, Messages.NOT_FOUND, 0, result);
  }

  return success(res, StatusCodes.OK, Messages.FETCHED, result.length, result);
});