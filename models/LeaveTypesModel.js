import pool from "../config/db.js";
import dbmessage from "../constants/dbErrorMessage.js";
import { Tables } from "../constants/tables.js";

export const getAllLeaveTypesModel = async (offset, limit) => {
  try {
    const query = `
    SELECT 
    leave_type_id, 
    leave_type_uuid, 
    type_name,
    short_code,
    description,
    is_active,
    created_at,
    updated_at
    FROM ${Tables.leaveType} LIMIT ? OFFSET ?`;

    const [rows] = await pool.query(query, [limit, offset]);

    const countQuery = `SELECT COUNT(*) as total FROM ${Tables.leaveType}`;
    const [[{ total }]] = await pool.query(countQuery);

    return { rows, total };
  } catch (error) {
    console.error(`${dbmessage.FAILED_TO_FETCH}`, error.message);
    throw new Error(dbmessage.FAILED_TO_FETCH);
  }
};

export const getActiveLeaveTypesModel = async () => {
  try {
    const query = `
    SELECT leave_type_id, type_name, short_code 
    FROM ${Tables.leaveType}
    WHERE is_active = 'Y'
    ORDER BY created_at DESC
    `;
    const [rows] = await pool.query(query);
    return rows;
  } catch (error) {
    console.error(`${dbmessage.FAILED_TO_FETCH}`, error.message);
    throw new Error(dbmessage.FAILED_TO_FETCH);
  }
};

export const getLeaveTypeByIdModel = async (leaveTypeUUID) => {
  try {
    const query = `
    SELECT leave_type_id, type_name, short_code 
    FROM ${Tables.leaveType}
    WHERE leave_type_uuid = ?
    ORDER BY created_at DESC
    `;
    const [rows] = await pool.query(query, [leaveTypeUUID]);
    return rows[0];
  } catch (error) {
    console.error(`${dbmessage.FAILED_TO_FETCH}`, error.message);
    throw new Error(dbmessage.FAILED_TO_FETCH);
  }
};