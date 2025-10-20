import Messages from "../constants/messages.js";
import StatusCodes from "../constants/statusCodes.js";
import { Log, Tables, TablesUUID } from "../constants/tables.js";
import { getActiveDepartmentsModel, getAllDepartmentsModel } from "../models/DepartmentsModel.js";
import asyncHandler from "../utils/asyncHandlerUtil.js";
import { deleteRecordById, getRecordById, getRecordByName, insertAuditLog, insertRecord, updateRecordById } from "../utils/dbHelper.js";
import { getPagination, getPagingData } from "../utils/pagination.js";
import { error, success } from "../utils/responseUtil.js";

export const createDepartment = asyncHandler(async (req, res) => {
    const { departmentName, departmentDesc, isActive } = req.body;

    const exist = await getRecordByName(Tables.department, "department_name", departmentName);

    if(exist && exist.department_name === departmentName) {
        return error(res, StatusCodes.CONFLICT, Messages.NAME)
    }

    const data = {
        department_name : departmentName,
        department_desc : departmentDesc,
        is_active : isActive
    }

    const inserted = await insertRecord(Tables.department, data);
    if(inserted) {
        await insertAuditLog(Tables.department, inserted.insertId, Log.INSERT, null, data, req.user?.id);
        return success(res, StatusCodes.CREATED, Messages.CREATED, 1)
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const updateDepartment = asyncHandler(async (req, res) => {
    const { departmentUuid } = req.params;
    const { departmentName, departmentDesc } = req.body;

    const existing = await getRecordById(Tables.department, TablesUUID.departmentUuid, departmentUuid);

    if(!existing) {
        return error(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
    }

    const data = {
        department_name : departmentName ?? existing.department_name,
        department_desc : departmentDesc ?? existing.department_desc
    }

    const updated = await updateRecordById(Tables.department, TablesUUID.departmentUuid, departmentUuid, data);
    if(updated) {
        await insertAuditLog(Tables.department, departmentUuid, Log.UPDATE, existing, data, req.user?.id);
        return success(res, StatusCodes.OK, Messages.UPDATED, 1)
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const updateStatus = asyncHandler(async (req, res) => {
    const { departmentUuid } = req.params;
    const { isActive } = req.body;

    const existing = await getRecordById(Tables.department, TablesUUID.departmentUuid, departmentUuid);
    if (!existing) {
        return error(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
    }

    if (existing.is_active === isActive) {
        return error(res,StatusCodes.CONFLICT, isActive === "Y" ? "Department is already active." : "Department is already inactive." );
    }

    const data = { 
        is_active: isActive 
    };
    const updated = await updateRecordById(Tables.department, TablesUUID.departmentUuid, departmentUuid, data);

    if (updated) {
        await insertAuditLog(
            Tables.department,
            departmentUuid,
            Log.UPDATE,
            existing,
            { is_active: isActive }, 
            req.user?.id
        );

        return success(res, StatusCodes.OK, `Department status updated to ${isActive === "Y" ? "Active" : "Inactive"}.`, 1);
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const deleteDepartment = asyncHandler(async (req, res) => {
    const { departmentUuid } = req.params;

    const existing = await getRecordById(Tables.department, TablesUUID.departmentUuid, departmentUuid);

    if(!existing) {
        return error(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
    }

    const deleted = await deleteRecordById(Tables.department, TablesUUID.departmentUuid, departmentUuid);

    if(deleted) {
        await insertAuditLog(Tables.department, departmentUuid, Log.DELETE, existing, null, req.user?.id);
        return success(res, StatusCodes.OK, Messages.DELETED, 1)
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const getAllDepartments = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query.page, req.query.limit);

  const { rows, total } = await getAllDepartmentsModel(offset, limit);

  if (rows.length === 0) {
    return success(res, StatusCodes.OK, Messages.NOT_FOUND, 0, []);
  }

  const result = getPagingData(rows, total, page, limit);

  return success(res, StatusCodes.OK, Messages.FETCHED, rows.length, result);
});

export const getDepartmentById = asyncHandler(async (req, res) => {
    const { departmentUuid } = req.params;

    const result = await getRecordById(Tables.department, TablesUUID.departmentUuid, departmentUuid);

    if(!result) {
        return success(res, StatusCodes.OK, Messages.NOT_FOUND, 0, result);
    }

    return success(res, StatusCodes.OK, Messages.FETCHED, 1, result);
});

export const getActiveDepartments = asyncHandler(async (req, res) => {
    const result = await getActiveDepartmentsModel();

    if(result.length === 0) {
        return success(res, StatusCodes.OK, Messages.NOT_FOUND, result.length, result);
    }

    return success(res, StatusCodes.OK, Messages.FETCHED, result.length, result);
});