import db from '../config/db.js';
import dbErrorMessage from '../constants/dbErrorMessage.js';
import StatusCodes from "../constants/statusCodes.js";

export const insertRecord = async (table, data) => {
  try {
    const keys = Object.keys(data);
    const placeholders = keys.map(() => '?').join(',');
    const query = `INSERT INTO ${table} (${keys.join(',')}) VALUES (${placeholders})`;
    const values = Object.values(data);
    const [result] = await db.query(query, values);
    return result;
  } catch (err) {
    console.error('DB Error:', err);

    if (err.code === 'ER_DUP_ENTRY') {
      const error = new Error('Duplicate entry: record already exists.');
      error.statusCode = StatusCodes.CONFLICT;
      throw error;
    }

    const error = new Error('Something went wrong while inserting the record.');
    error.statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
    throw error;
  }
};

export const insertMultipleRecords = async (tableName, records) => {
  if (!records.length) return false;

  const columns = Object.keys(records[0]); // e.g., [team_id, player_user_id, is_active]
  const values = records.map(Object.values); // [[2, 3, 'Y'], [2, 5, 'Y']]

  const placeholders = values.map(() => `(${columns.map(() => '?').join(', ')})`).join(', ');
  const sql = `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES ${placeholders}`;

  const flattenedValues = values.flat(); // Flatten to [2, 3, 'Y', 2, 5, 'Y']

  const [result] = await db.query(sql, flattenedValues);
  return result.affectedRows === records.length;
};

export const getAllRecords = async (table, orderBy, order) => {
    try {
      const [rows] = await db.query(`SELECT * FROM ${table} ORDER BY ${orderBy}  ${order}`);
      return rows;
    } catch (error) {
      console.log('db error', error);
      throw new Error(dbErrorMessage.FAILED_TO_FETCH);
    }
};

export const getRecordById = async (table, id_key,  id) => {
   try {
     const [rows] = await db.query(`SELECT * FROM ${table} WHERE ${id_key} = ?`, [id])
     return rows[0];
   } catch (error) {
     console.log('db error', error);
     throw new Error(dbErrorMessage.FAILED_TO_FETCH_BY_ID);
   }
}

export const updateRecordById = async (table, id_key, id, data) => {
  try {
    const fields = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = Object.values(data);
    const query = `UPDATE ${table} SET ${fields} WHERE ${id_key} = ?`;
    const [result] = await db.query(query, [...values, id]);
    return result.affectedRows > 0;
  } catch (error) {
    console.log('db error', error);
    throw new Error(dbErrorMessage.FAILED_TO_UPDATE);
  }
};

export const deleteRecordById = async (table, uuidColumn, uuidValue) => {
  try {
    const [result] = await db.query(
      `DELETE FROM ${table} WHERE ${uuidColumn} = ?`,
      [uuidValue]   // <-- Binding parameter prevents SQL injection & auto quotes string
    );
    return result.affectedRows > 0;
  } catch (error) {
    console.error("DB Error in deleteRecordById:", error);
    throw new Error("Failed to delete. Please try again later.");
  }
};

export const getRecordByEmail = async (table, id_key,  id) => {
   try {
     const [rows] = await db.query(`SELECT * FROM ${table} WHERE ${id_key} = ?`, [id])
     return rows[0];
   } catch (error) {
     console.log('db error', error);
     throw new Error(dbErrorMessage.FAILED_TO_FETCH_BY_ID);
   }
}

export const getRecordByName = async (table, column_name,  name) => {
   try {
     const [rows] = await db.query(`SELECT * FROM ${table} WHERE ${column_name} = ?`, [name])
     return rows[0];
   } catch (error) {
     console.log('db error', error);
     throw new Error(dbErrorMessage.FAILED_TO_FETCH_BY_ID);
   }
}

export const insertAuditLog = async (tableName, recordUuid, action, oldData, newData, userId = null) => {
  await db.query(
    `INSERT INTO audit_logs (table_name, record_uuid, action, old_data, new_data, performed_by)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      tableName,
      recordUuid,
      action,
      oldData ? JSON.stringify(oldData) : null,
      newData ? JSON.stringify(newData) : null,
      userId
    ]
  );
};