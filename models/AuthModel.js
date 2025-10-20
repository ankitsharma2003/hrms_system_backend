import pool from '../config/db.js';

export const findUserByEmailModel = async (email) => {
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  } catch (error) {

  }
};

export const findUserByEmailById = async (userId) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM users WHERE user_id = ? LIMIT 1`,
      [userId]
    );
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {

  }
};