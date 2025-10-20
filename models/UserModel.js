import db from "../config/db.js";
import { RolesId, Tables, TablesId } from "../constants/tables.js";


export const getUsersModel = async () => {
  try {
    const query = `
      SELECT 
        u.user_id, 
        u.role_id, 
        u.email, 
        u.first_name, 
        u.last_name, 
        u.phone_number, 
        u.date_of_birth, 
        u.gender,
        u.address,
        u.profile_picture_url, 
        u.is_active, 
        u.created_at,
        u.updated_at,
        rl.role_name
      FROM ${Tables.user} AS u
      LEFT JOIN ${Tables.role} AS rl 
        ON rl.${TablesId.roleId} = u.${TablesId.roleId}
      ORDER BY u.${TablesId.userId} DESC
    `;
    
    const [rows] = await db.query(query);
    return rows;
  } catch (error) {
    console.error("DB error:", error.message);
    throw new Error("Database query failed");
  }
};

export const getActiveCoachesModel = async () => {
  try {
       const query = `
      SELECT 
        u.user_id,
        u.first_name,
        u.last_name,
        u.email,
        u.gender,
        rl.role_name
      FROM ${Tables.user} AS u
      LEFT JOIN ${Tables.role} AS rl ON rl.${TablesId.roleId} = u.${TablesId.roleId}
      WHERE u.${TablesId.roleId} = ${RolesId.Coach}
      ORDER BY u.${TablesId.userId} DESC
    `;
    const [result] = await db.query(query);
    return result;
  } catch (error) {
    console.error("DB error:", error.message);
    throw new Error("Database query failed");
  }
}

export const getActiveUserPlayerModel = async () => {
  try {
       const query = `
      SELECT 
        u.user_id,
        u.first_name,
        u.last_name,
        u.email,
        u.gender,
        rl.role_name
      FROM ${Tables.user} AS u
      LEFT JOIN ${Tables.role} AS rl ON rl.${TablesId.roleId} = u.${TablesId.roleId}
      WHERE u.${TablesId.roleId} = ${RolesId.Player}
      ORDER BY u.${TablesId.userId} DESC
    `;
    const [result] = await db.query(query);
    return result;
  } catch (error) {
    console.error("DB error:", error.message);
    throw new Error("Database query failed");
  }
}
