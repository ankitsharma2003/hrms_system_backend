import pool from "../config/db.js";
import dbmessage from "../constants/dbErrorMessage.js";
import { Tables } from "../constants/tables.js";

export const getAllDepartmentsModel = async (offset, limit) => {
  try {
    const query = `
    SELECT 
    department_id, 
    department_uuid, 
    department_name,
    department_desc,
    is_active,
    created_at,
    updated_at
    FROM ${Tables.department} LIMIT ? OFFSET ?`;

    const [rows] = await pool.query(query, [limit, offset]);

    const countQuery = `SELECT COUNT(*) as total FROM ${Tables.department}`;
    const [[{ total }]] = await pool.query(countQuery);

    return { rows, total };
  } catch (error) {
    console.error(`${dbmessage.FAILED_TO_FETCH}`, error.message);
    throw new Error(dbmessage.FAILED_TO_FETCH);
  }
};

export const getActiveDepartmentsModel = async () => {
  try {
    const query = `
    SELECT department_id, department_name 
    FROM ${Tables.department}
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