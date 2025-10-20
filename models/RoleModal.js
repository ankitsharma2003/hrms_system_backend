import pool from "../config/db.js";
import { Tables } from "../constants/tables.js";

export const getAllRoleModel = async () => {
  try {
    const query = `SELECT role_id, public_id,role_name, description, is_active, created_at
    FROM ${Tables.role} 
    ORDER BY created_at DESC`;
    const [result] = await pool.query(query);
    return result;
  } catch (error) {
    console.error("error", error);
    throw new Error("DB error", error);
  }
};

export const getAllRoleModels = async (limit, offset) => {
  try {
    const query = `
      SELECT role_id, public_id, role_name, description, is_active, created_at
      FROM ${Tables.role} 
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `;
    const [result] = await pool.query(query, [limit, offset]);

    const countQuery = `SELECT COUNT(*) as total FROM ${Tables.role}`;
    const [countResult] = await pool.query(countQuery);
    const total = countResult[0].total;

    return { data: result, total };
  } catch (error) {
    console.error("error", error);
    throw new Error("DB error");
  }
};


export const getActiveRolesModel = async () => {
  try {
    const query = "SELECT * FROM roles WHERE is_active = 'Y' ORDER BY role_id DESC";
    const [result] = await pool.query(query);
    return result;
  } catch (error) {
    console.error("error", error);
    throw new Error("DB error", error);
  }
};
