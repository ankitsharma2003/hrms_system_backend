import Messages from "../constants/messages.js";
import StatusCodes from "../constants/statusCodes.js";
import { Log, Tables, TablesUUID } from "../constants/tables.js";
import { getActiveDesignationsModel, getAllDesignationsModel, getDesignationsByIdModel } from "../models/DesignationsModel.js";
import asyncHandler from "../utils/asyncHandlerUtil.js";
import { deleteRecordById, getRecordById, getRecordByName, insertAuditLog, insertRecord, updateRecordById } from "../utils/dbHelper.js";
import { getPagination, getPagingData } from "../utils/pagination.js";
import { error, success } from "../utils/responseUtil.js";


export const createDesignations = asyncHandler(async (req, res) => {
    const { departmentId, designationTitle, designationDesc, isActive } = req.body;

    const exist = await getRecordByName(Tables.designation, "designation_title", designationTitle);
    if (exist) {
        return error(res, StatusCodes.CONFLICT, Messages.NAME);
    }

    const data = {
        department_id: departmentId,
        designation_title: designationTitle,
        designation_desc: designationDesc,
        is_active: isActive
    }

    const inserted = await insertRecord(Tables.designation, data);
    if (inserted) {
        insertAuditLog(Tables.designation, inserted.insertId, Log.INSERT, null, data, req.user?.id);
        return success(res, StatusCodes.CREATED, Messages.CREATED, 1);
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const updateDesignations = asyncHandler(async (req, res) => {
    const { designationUuid } = req.params;
    const { departmentId, designationTitle, designationDesc } = req.body;

    const existing = await getRecordById(Tables.designation, TablesUUID.designationUuid, designationUuid);
    if (!existing) {
        return error(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
    }

    const data = {
        department_id: departmentId ?? existing.department_id,
        designation_title: designationTitle ?? existing.designation_title,
        designation_desc: designationDesc ?? existing.designation_desc
    }

    const updated = await updateRecordById(Tables.designation, TablesUUID.designationUuid, designationUuid, data);
    if (updated) {
        insertAuditLog(Tables.designation, designationUuid, Log.UPDATE, existing, data, req.user?.id);
        return success(res, StatusCodes.OK, Messages.UPDATED, 1);
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const updateStatus = asyncHandler(async (req, res) => {
    const { designationUuid } = req.params;
    const { isActive } = req.body;

    const existing = await getRecordById(Tables.designation, TablesUUID.designationUuid, designationUuid);
    if (!existing) {
        return error(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
    }

    if (existing.is_active === isActive) {
        return error(res, StatusCodes.CONFLICT, isActive === "Y" ? "Department is already active." : "Department is already inactive.");
    }

    const data = {
        is_active: isActive ?? existing.is_active
    }

    const updated = await updateRecordById(Tables.designation, TablesUUID.designationUuid, designationUuid, data);
    if (updated) {
        insertAuditLog(Tables.designation, designationUuid, Log.UPDATE, existing, data, req.user?.id);
        return success(res, StatusCodes.OK, Messages.UPDATED, 1);
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    }
});

export const deleteDesignationsById = asyncHandler(async (req, res) => {
    const { designationUuid } = req.params;

    const existing = await getRecordById(Tables.designation, TablesUUID.designationUuid, designationUuid);
    if (!existing) {
        return error(res, StatusCodes.NOT_FOUND, Messages.NOT_FOUND);
    }

    const deleted = await deleteRecordById(Tables.designation, TablesUUID.designationUuid, designationUuid);
    if (deleted) {
        await insertAuditLog(Tables.designation, designationUuid, Log.DELETE, existing, null, req.user?.id);
        return success(res, StatusCodes.OK, Messages.DELETED, 1);
    } else {
        return error(res, StatusCodes.INTERNAL_SERVER_ERROR, Messages.COMMON.FAILED);
    };
});

export const getAllDesignations = asyncHandler(async (req, res) => {
    const { page, limit, offset } = getPagination(req.query.page, req.query.limit);

    const { rows, total } = await getAllDesignationsModel(offset, limit);

    if (rows.length === 0) {
        return success(res, StatusCodes.OK, Messages.NOT_FOUND, 0, []);
    }

    const result = getPagingData(rows, total, page, limit);
    return success(res, StatusCodes.OK, Messages.FETCHED, rows.length, result);
});

export const getDesignationsById = asyncHandler(async (req, res) => {
    const { designationUuid } = req.params;
    const result = await getDesignationsByIdModel(designationUuid);

    if (!result) {
        return success(res, StatusCodes.OK, Messages.NOT_FOUND, 0, []);
    }

    return success(res, StatusCodes.OK, Messages.FETCHED, 1, result);
});

export const getActiveDesignations = asyncHandler(async (req, res) => {
    const result = await getActiveDesignationsModel();

    if (result.length === 0) {
        return success(res, StatusCodes.OK, Messages.NOT_FOUND, result.length, result);
    }

    return success(res, StatusCodes.OK, Messages.FETCHED, result.length, result);
});