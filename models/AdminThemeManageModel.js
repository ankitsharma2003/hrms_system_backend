import db from '../config/db.js';


export const addAdminThemeModel = async (values) => {
    try {
        const query = `INSERT INTO admin_theme_manage (theme_background, theme_primary_color, theme_navigation_header, theme_header, theme_sidebar, header_layout, header_position, header_sidebar, header_sidebar_position, content_body_font, content_container) VALUES (?,?,?,?,?,?,?,?,?,?,?)`;
        const [result] = await db.query(query, Object.values(values));
        return result.affectedRows;
    } catch (err) {
        console.log('error', err.message);
        throw new Error("DB Error");
    }
}

export const updateAdminThemeModel = async (admin_theme_id, values) => {
    try {
        const query = `
            UPDATE admin_theme_manage
            SET 
                theme_background = ?,
                theme_primary_color = ?,
                theme_navigation_header = ?,
                theme_header = ?,
                theme_sidebar = ?,
                header_layout = ?,
                header_position = ?,
                header_sidebar = ?,
                header_sidebar_position = ?,
                content_body_font = ?,
                content_container = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE admin_theme_id = ?`;

        const queryValues = [...Object.values(values), admin_theme_id];

        const [result] = await db.query(query, queryValues);
        return result.affectedRows;

    } catch (err) {
        console.log('error', err.message);
        throw new Error("DB Error");
    }
};

export const getAdminThemeModel = async () => {
    try {
        const query = `SELECT * FROM admin_theme_manage`;
        const [result] = await db.query(query);
        return result;
    } catch (err) {
        console.log('error', err.message);
        throw new Error("DB Error");
    }
}

export const getAdminThemeByIdModel = async (admin_theme_id) => {
    try {
        const query = 'SELECT * FROM admin_theme_manage WHERE admin_theme_id = ?';
        const [result] = await db.query(query, [admin_theme_id]);
        return result[0];
    } catch (err) {
        console.log('error', err.message);
        throw new Error("DB Error");
    }
}