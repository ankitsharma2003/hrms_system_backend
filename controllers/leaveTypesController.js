import Messages from "../constants/messages.js";
import StatusCodes from "../constants/statusCodes.js";
import { Log, Tables, TablesUUID } from "../constants/tables.js";
import { getActiveLeaveTypesModel, getAllLeaveTypesModel, getLeaveTypeByIdModel } from "../models/LeaveTypesModel.js";
import asyncHandler from "../utils/asyncHandlerUtil.js";
import { deleteRecordById, getRecordById, getRecordByName, insertAuditLog, insertRecord, updateRecordById } from "../utils/dbHelper.js";
import { getPagination, getPagingData } from "../utils/pagination.js";
import { error, success } from "../utils/responseUtil.js";

export const createLeaveType = asyncHandler(async (req, res) => {
    const { typeName, shortCode, description, isActive } = req.body;

    const exist = await getRecordByName(Tables.leaveType, "type_name", typeName);

    if(exist) {
        return error(res, StatusCodes.CONFLICT, Messages.NAME)
    }

    const data = {
        type_name : typeName,
        short_code : shortCode,
        description,
        is_active : isActive
    }

    const inserted = await insertRecord(Tables.leaveType, data);
    if(inserted) {
        await insertAuditLog(Tables.leaveType, inserted.insertId, Log.INSERT, null, data, req.user?.id);
        return success(res, StatusCodes.CREATED, Messages.CREATED, 1)
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const updateLeaveType = asyncHandler(async (req, res) => {
    const { leaveTypeUUID } = req.params;
    const { typeName, shortCode, description } = req.body;

    const existing = await getRecordById(Tables.leaveType, TablesUUID.leaveTypeUuid, leaveTypeUUID);

    if(!existing) {
        return error(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
    }

    const data = {
        type_name : typeName ?? existing.type_name,
        short_code : shortCode ?? existing.short_code,
        description : description ?? existing.description,
    }

    const updated = await updateRecordById(Tables.leaveType, TablesUUID.leaveTypeUuid, leaveTypeUUID, data);
    if(updated) {
        await insertAuditLog(Tables.leaveType, leaveTypeUUID, Log.UPDATE, existing, data, req.user?.id);
        return success(res, StatusCodes.OK, Messages.UPDATED, 1)
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const updateStatus = asyncHandler(async (req, res) => {
    const { leaveTypeUUID } = req.params;
    const { isActive } = req.body;

    const existing = await getRecordById(Tables.leaveType, TablesUUID.leaveTypeUuid, leaveTypeUUID);
    if (!existing) {
        return error(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
    }

    if (existing.is_active === isActive) {
        return error(res, StatusCodes.CONFLICT, isActive === "Y" ? "Department is already active." : "Department is already inactive." );
    }

    const data = { 
        is_active: isActive 
    };

    const updated = await updateRecordById(Tables.leaveType, TablesUUID.leaveTypeUuid, leaveTypeUUID, data);

    if (updated) {
        await insertAuditLog(
            Tables.leaveType,
            leaveTypeUUID,
            Log.UPDATE,
            existing,
            { is_active: isActive }, 
            req.user?.id
        );

        return success(res, StatusCodes.OK, `Leave Name Type status updated to ${isActive === "Y" ? "Active" : "Inactive"}.`, 1);
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const deleteLeaveType = asyncHandler(async (req, res) => {
    const { leaveTypeUUID } = req.params;

    const existing = await getRecordById(Tables.leaveType, TablesUUID.leaveTypeUuid, leaveTypeUUID);

    if(!existing) {
        return error(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
    }

    const deleted = await deleteRecordById(Tables.leaveType, TablesUUID.leaveTypeUuid, leaveTypeUUID);

    if(deleted) {
        await insertAuditLog(Tables.leaveType, leaveTypeUUID, Log.DELETE, existing, null, req.user?.id);
        return success(res, StatusCodes.OK, Messages.DELETED, 1)
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const getAllLeaveTypes = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query.page, req.query.limit);

  const { rows, total } = await getAllLeaveTypesModel(offset, limit);

  if (rows.length === 0) {
    return success(res, StatusCodes.OK, Messages.NOT_FOUND, 0, []);
  }

  const result = getPagingData(rows, total, page, limit);

  return success(res, StatusCodes.OK, Messages.FETCHED, rows.length, result);
});

export const getLeaveTypeById = asyncHandler(async (req, res) => {
    const { leaveTypeUUID } = req.params;

    const result = await getLeaveTypeByIdModel(leaveTypeUUID);

    if(!result) {
        return success(res, StatusCodes.OK, Messages.NOT_FOUND, 0, result);
    }

    return success(res, StatusCodes.OK, Messages.FETCHED, 1, result);
});

export const getActiveLeaveTypes = asyncHandler(async (req, res) => {
    const result = await getActiveLeaveTypesModel();

    if(result.length === 0) {
        return success(res, StatusCodes.OK, Messages.NOT_FOUND, result.length, result);
    }

    return success(res, StatusCodes.OK, Messages.FETCHED, result.length, result);
});