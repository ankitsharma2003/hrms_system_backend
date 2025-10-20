import pool from "../config/db.js";
import { Tables, TablesId, TablesUUID } from "../constants/tables.js";

export const getAllDesignationsModel = async (offset, limit) => {
  try {
    const query = `SELECT designation_id, designation_uuid, department_id, designation_title, designation_desc, is_active, created_at, updated_at, deleted_at FROM ${Tables.designation} LIMIT ? OFFSET ?`;
    const [rows] = await pool.query(query, [limit, offset]);

    const countQuery = `SELECT COUNT(*) as total FROM ${Tables.designation}`;
    const [[{ total }]] = await pool.query(countQuery);

    return { rows, total };
  } catch (error) {
    console.error(`${dbmessage.FAILED_TO_FETCH}`, error.message);
    throw new Error(dbmessage.FAILED_TO_FETCH);
  }
};

export const getDesignationsByIdModel = async (designationUuid) => {
  try {
    const query = `SELECT 
    designation_id, designation_uuid, department_id, designation_title, designation_desc, is_active, created_at, updated_at, deleted_at 
    FROM ${Tables.designation}
    WHERE ${TablesUUID.designationUuid} = ?
    `;
    const [rows] = await pool.query(query, [designationUuid]);
    return rows;
  } catch (error) {
    console.error(`${dbmessage.FAILED_TO_FETCH}`, error.message);
    throw new Error(dbmessage.FAILED_TO_FETCH);
  }
};

export const getActiveDesignationsModel = async () => {
  try {
    const query = `
    SELECT designation_id, designation_title 
    FROM ${Tables.designation}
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