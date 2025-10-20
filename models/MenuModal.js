import db from "../config/db.js";

export const createMenuModel = async (
  menuName,
  menuUrl,
  menuIcon,
  menuOrder,
  isActive
) => {
  try {
    const query = `INSERT INTO menus (menu_name, menu_url, menu_icon, menu_order, is_active) VALUES (?, ?, ?, ?, ?)`;
    const [result] = await db.query(query, [
      menuName,
      menuUrl,
      menuIcon,
      menuOrder,
      isActive,
    ]);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("DB error", error);
  }
};

export const getAllMenusModel = async () => {
  try {
    const query = "SELECT * FROM menus";
    const [result] = await db.query(query);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("DB error", error);
  }
};

export const getMenuByIdModel = async (menuId) => {
  try {
    const query = "SELECT * FROM menus WHERE menu_id = ?";
    const [result] = await db.query(query, [menuId]);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("DB error", error);
  }
};

export const updateMenuByIdModel = async (
  menuName,
  menuUrl,
  menuIcon,
  menuOrder,
  isActive,
  menuId
) => {
  try {
    const query = `
      UPDATE menus
      SET menu_name = ?, menu_url = ?, menu_icon = ?, menu_order = ?, is_active = ?
      WHERE menu_id = ?`;
    const [result] = await db.query(query, [
      menuName,
      menuUrl,
      menuIcon,
      menuOrder,
      isActive,
      menuId,
    ]);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("DB error", error);
  }
};

export const deleteMenuByIdModel = async (menuId) => {
  try {
    const query = "DELETE FROM menus WHERE menu_id = ?";
    const [result] = await db.query(query, [menuId]);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("DB error", error);
  }
};

export const getMenusWithSubmenusModel = async () => {
  try {
    const query = `
      SELECT 
        m.menu_id, 
        m.menu_name, 
        m.menu_url, 
        m.menu_icon, 
        m.menu_order, 
        m.is_active,
        (
          SELECT JSON_ARRAYAGG(
            JSON_OBJECT(
              'sub_menu_id', sm.sub_menu_id,
              'sub_menu_name', sm.sub_menu_name,
              'sub_menu_url', sm.sub_menu_url,
              'sub_menu_icon', sm.sub_menu_icon,
              'sub_menu_order', sm.sub_menu_order,
              'is_active', sm.is_active
            )
          )
          FROM sub_menus sm
          WHERE sm.menu_id = m.menu_id AND sm.is_active = 1
        ) AS sub_menus
      FROM menus m
      WHERE m.is_active = 1;
    `;
    const [menus] = await db.query(query);
    return menus;
  } catch (error) {
    console.error("Error fetching menus with submenus:", error);
    throw new Error("Error fetching menus with submenus");
  }
};

export const getAllMenusWithSubmenusModel = async () => {
  try {
    const query = `
      SELECT 
        m.menu_id, 
        m.menu_name, 
        m.menu_url, 
        m.menu_icon, 
        m.menu_order, 
        m.is_active,
        (
          SELECT JSON_ARRAYAGG(
            JSON_OBJECT(
              'sub_menu_id', sm.sub_menu_id,
              'sub_menu_name', sm.sub_menu_name,
              'sub_menu_url', sm.sub_menu_url,
              'sub_menu_icon', sm.sub_menu_icon,
              'sub_menu_order', sm.sub_menu_order,
              'is_active', sm.is_active
            )
          )
          FROM sub_menus sm
          WHERE sm.menu_id = m.menu_id
        ) AS sub_menus
      FROM menus m;
    `;
    const [menus] = await db.query(query);
    return menus;
  } catch (error) {
    console.error("Error fetching menus with submenus:", error);
    throw new Error("Error fetching menus with submenus");
  }
};

export const getSubMenuByMenuIdModel = async (menuId) => {
  try {
    const query = "SELECT sub_menu_name FROM sub_menus WHERE menu_id = ?";
    const [result] = await db.query(query, [menuId]);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("DB error", error);
  }
};


// SubMenu API 
export const createSubMenuModel = async (
  subMenuName,
  subMenuUrl,
  subMenuIcon,
  subMenuOrder,
  isActive,
  menuId
) => {
  try {
    const query = `INSERT INTO sub_menus (sub_menu_name, sub_menu_url, sub_menu_icon, sub_menu_order, is_active, menu_id) VALUES (?, ?, ?, ?, ?, ?)`;
    const [result] = await db.query(query, [
      subMenuName,
      subMenuUrl,
      subMenuIcon,
      subMenuOrder || 0,
      isActive,
      menuId
    ]);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("Database error.");
  }
};

export const getAllSubMenusModel = async () => {
  try {
    const query = "SELECT * FROM sub_menus";
    const [result] = await db.query(query);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("Database error.");
  }
};

export const getSubMenuByIdModel = async (subMenuId) => {
  try {
    const query = "SELECT * FROM sub_menus WHERE sub_menu_id = ?";
    const [result] = await db.query(query, [subMenuId]);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("Database error.");
  }
};

export const updateSubMenuByIdModel = async (
  subMenuName,
  subMenuUrl,
  subMenuIcon,
  subMenuOrder,
  isActive,
  subMenuId
) => {
  try {
    const query = `UPDATE sub_menus SET sub_menu_name = ?, sub_menu_url = ?, sub_menu_icon = ?, sub_menu_order = ?, is_active = ? WHERE sub_menu_id = ?`;
    const [result] = await db.query(query, [
      subMenuName,
      subMenuUrl,
      subMenuIcon,
      subMenuOrder || 0,
      isActive,
      subMenuId
    ]);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("Database error.");
  }
};

export const deleteSubMenuByIdModel = async (subMenuId) => {
  try {
    const query = "DELETE FROM sub_menus WHERE sub_menu_id = ?";
    const [result] = await db.query(query, [subMenuId]);
    return result;
  } catch (error) {
    console.error("DB error:", error);
    throw new Error("Database error.");
  }
};


export const upsertRolePermissionsModel = async (rolePermissions) => {
  try {
    // Iterate over each permission
    for (const permission of rolePermissions) {
      const { role_id, menu_id, sub_menu_id } = permission;

      // Check if a record with the same `role_id`, `menu_id`, and `sub_menu_id` exists
      const queryCheck = `
        SELECT role_permission_id FROM role_permissions 
        WHERE role_id = ? AND menu_id = ? AND sub_menu_id = ?
      `;
      const [existingRows] = await db.query(queryCheck, [role_id, menu_id, sub_menu_id]);
      

      if (existingRows.length > 0) {
        const queryUpdate = `
          UPDATE role_permissions 
          SET 
            can_add = ?, 
            can_view = ?, 
            can_edit = ?, 
            can_delete = ?, 
            menu_display_order = ?, 
            status = ?, 
            menu_url = ?, 
            is_main_menu = ?, 
            is_sub_menu = ?
          WHERE role_permission_id = ?
        `;
        await db.query(queryUpdate, [
          permission.can_add || "Y",
          permission.can_view || "N",
          permission.can_edit || "N",
          permission.can_delete || "N",
          permission.menu_display_order || 0,
          permission.status || "active",
          permission.menu_url,
          permission.is_main_menu || "N",
          permission.is_sub_menu || "N",
          existingRows[0].role_permission_id,
        ]);
      } else {
        const queryInsert = `
          INSERT INTO role_permissions 
          (role_id, menu_id, sub_menu_id, can_add, can_view, can_edit, can_delete, menu_display_order, status, menu_url, is_main_menu, is_sub_menu)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        await db.query(queryInsert, [
          role_id,
          menu_id,
          sub_menu_id,
          permission.can_add || "Y",
          permission.can_view || "N",
          permission.can_edit || "N",
          permission.can_delete || "N",
          permission.menu_display_order || 0,
          permission.status || "active",
          permission.menu_url,
          permission.is_main_menu || "N",
          permission.is_sub_menu || "N",
        ]);
      }
    }
  } catch (error) {
    console.error("Error upserting role permissions:", error);
    throw new Error("DB error", error);
  }
};


export const getAllRolePermissionsModel = async () => {
  try {
    const query = "SELECT * FROM role_permissions";
    const [result] = await db.query(query);
    return result;
  } catch (error) {
    console.error("Error fetching role permissions:", error);
    throw new Error("DB error", error);
  }
};

export const getRolePermissionByIdModel = async (rolePermissionId) => {
  try {
    // const query = "SELECT * FROM role_permissions WHERE role_permission_id = ?";
    const query = `
    SELECT rp.*, m.menu_name AS menu_name, sm.sub_menu_name AS sub_menu_name 
    FROM role_permissions rp
    LEFT JOIN menus m ON rp.menu_id = m.menu_id
    LEFT JOIN sub_menus sm ON rp.sub_menu_id = sm.sub_menu_id
    WHERE rp.role_id = ?
  `;
    const [result] = await db.query(query, [rolePermissionId]);
    return result;
  } catch (error) {
    console.error("Error fetching role permission:", error);
    throw new Error("DB error", error);
  }
};

export const updateRolePermissionModel = async (rolePermissionId, updateFields) => {
  try {
    const fields = Object.keys(updateFields)
      .map((field) => `${field} = ?`)
      .join(", ");
    const values = Object.values(updateFields);

    const query = `
      UPDATE role_permissions
      SET ${fields}
      WHERE role_permission_id = ?
    `;

    values.push(rolePermissionId);
    const [result] = await db.query(query, values);
    return result;
  } catch (error) {
    console.error("Error updating role permission:", error);
    throw new Error("DB error");
  }
};

export const deleteRolePermissionByIdModel = async (rolePermissionId) => {
  try {
    const query = "DELETE FROM role_permissions WHERE role_permission_id = ?";
    const [result] = await db.query(query, [rolePermissionId]);
    return result;
  } catch (error) {
    console.error("Error deleting role permission:", error);
    throw new Error("DB error", error);
  }
};

export const getNavigationMenuModel = async (roleId) => {
  try {
    const query = `
      SELECT
        m.menu_id,
        m.menu_name,
        m.menu_url AS menu_link,
        m.menu_icon,
        m.menu_order,
        m.is_active,
        rp.is_main_menu,
        sm.sub_menu_id,
        sm.sub_menu_name,
        sm.sub_menu_url AS sub_menu_link,
        sm.sub_menu_icon,
        sm.sub_menu_order,
        sm.is_active,
        rp.is_sub_menu
      FROM
        role_permissions rp
      LEFT JOIN
        menus m ON rp.menu_id = m.menu_id
      LEFT JOIN
        sub_menus sm ON rp.sub_menu_id = sm.sub_menu_id
      WHERE
        rp.role_id = ?
        AND rp.can_view = 'Y'
        AND rp.status = 'active'
        AND (rp.is_main_menu = 'Y' OR rp.is_sub_menu = 'Y')
      ORDER BY
        m.menu_order, sm.sub_menu_order;
    `;

    const [result] = await db.query(query, [roleId]);
    return result;
  } catch (error) {
    console.error("Error fetching navigation menu:", error);
    throw new Error("DB error");
  }
};