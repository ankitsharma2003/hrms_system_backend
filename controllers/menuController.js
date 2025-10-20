import {
    createMenuModel,
    createSubMenuModel,
    deleteMenuByIdModel,
    deleteRolePermissionByIdModel,
    deleteSubMenuByIdModel,
    getAllMenusModel,
    getAllMenusWithSubmenusModel,
    getAllRolePermissionsModel,
    getAllSubMenusModel,
    getMenuByIdModel,
    getMenusWithSubmenusModel,
    getNavigationMenuModel,
    getRolePermissionByIdModel,
    getSubMenuByIdModel,
    getSubMenuByMenuIdModel,
    updateMenuByIdModel,
    updateRolePermissionModel,
    updateSubMenuByIdModel,
    upsertRolePermissionsModel,
} from "../models/MenuModal.js";
import message from "../constants/messages.js";
  
export const createMenu = async (req, res) => {
    try {
      const { menuName, menuUrl, menuIcon, menuOrder, isActive } = req.body;

      if(!menuName) {
        return res.status(400).json({ success : false, message : "All fields(menuName, menuUrl, menuIcon,) are required."})
      }
  
       await createMenuModel(
        menuName,
        menuUrl,
        menuIcon,
        menuOrder,
        isActive
      );
  
      return res.status(201).json({
        success: true,
        message: message.CREATED,
      });
    } catch (error) {
      console.error(message.LOG_ERROR, error);
      return res
        .status(500)
        .json({ success: false, message: message.SERVER_ERROR, error });
    }
  };
  
  export const getAllMenus = async (req, res) => {
    try {
      const result = await getAllMenusModel();
  
      if (result.length === 0) {
        return res.status(200).json({
          success: true,
          message: message.NO_DATA_FOUND,
          data: [],
          pagination: null,
        });
      }
  
      return res.status(200).json({
        success: true,
        message: message.FETCHED,
        data: result
      });
    } catch (error) {
      console.error(message.LOG_ERROR, error.message || error);
      return res.status(500).json({
        success: false,
        message: message.SERVER_ERROR,
      });
    }
  };
  
  export const getMenuById = async (req, res) => {
    try {
      const { menuId } = req.params;
  
      if (!menuId) {
        return res.status(400).json({
          success: false,
          message: "Menu ID is required.",
        });
      }
  
      const result = await getMenuByIdModel(menuId);
  
      if (result.length === 0) {
        return res.status(200).json({
          success: true,
          message: message.NO_DATA_FOUND,
          data: [],
        });
      }
  
      return res.status(200).json({
        success: true,
        message: message.FETCHED,
        data: result,
      });
    } catch (error) {
      console.error(message.LOG_ERROR, error.message || error);
      return res.status(500).json({
        success: false,
        message: message.SERVER_ERROR,
      });
    }
  };
  
  export const updateMenuById = async (req, res) => {
    try {
      const { menuId } = req.params;
      const { menuName, menuUrl, menuIcon, menuOrder, isActive } = req.body;
  
      if (!menuId) {
        return res.status(400).json({
          success: false,
          message: "Menu ID is required.",
        });
      }
  
      const existingMenus = await getMenuByIdModel(menuId);
  
      const existingMenu = existingMenus[0];
  
      const updatedMenuName = menuName || existingMenu.menu_name;
      const updatedMenuUrl = menuUrl || existingMenu.menu_url;
      const updatedMenuIcon = menuIcon || existingMenu.menu_icon;
      const updatedMenuOrder = menuOrder || existingMenu.menu_order;
      const updatedIsActive = isActive || existingMenu.is_active;
  
       await updateMenuByIdModel(
        updatedMenuName,
        updatedMenuUrl,
        updatedMenuIcon,
        updatedMenuOrder,
        updatedIsActive,
        menuId
      );
  
      return res.status(200).json({
        success: true,
        message: message.UPDATED,
      });
    } catch (error) {
      console.error(message.LOG_ERROR, error);
      return res.status(500).json({
        success: false,
        message: message.SERVER_ERROR,
        error,
      });
    }
  };
  
  export const deleteMenuById = async (req, res) => {
    try {
      const { menuId } = req.params;
  
      if (!menuId) {
        return res.status(400).json({
          success: false,
          message: "Menu ID is required.",
        });
      }
  
      const result = await deleteMenuByIdModel(menuId);
  
      if (result.affectedRows === 0) {
        return res.status(200).json({
          success: true,
          message: message.NO_DATA_FOUND,
        });
      }
  
      return res.status(200).json({
        success: true,
        message: message.DELETED,
      });
    } catch (error) {
      console.error(message.LOG_ERROR, error.message || error);
      return res.status(500).json({
        success: false,
        message: message.SERVER_ERROR,
      });
    }
  };
  
  export const getMenusWithSubmenus = async (req, res) => {
    try {
      const menus = await getMenusWithSubmenusModel();
  
      return res.status(200).json({
        success: true,
        message: "Menus & Sub-Menus fetched successfully.",
        data: menus,
      });
    } catch (error) {
      console.error("Error fetching menus with submenus:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message,
      });
    }
  };
  
  
  export const getAllMenusWithSubmenus = async (req, res) => {
    try {
      const menus = await getAllMenusWithSubmenusModel();
  
      return res.status(200).json({
        success: true,
        message: "All Menus & Sub-Menus fetched successfully.",
        data: menus,
      });
    } catch (error) {
      console.error("Error fetching menus with submenus:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message,
      });
    }
  };
  
  export const getSubMenuByMenuId = async (req, res) => {
    try {
      const { menuId } = req.params;
  
      if (!menuId) {
        return res.status(400).json({
          success: false,
          message: "Menu ID is required.",
        });
      }
  
      const result = await getSubMenuByMenuIdModel(menuId);
  
      if (result.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No menu found.",
          data: [],
        });
      }
  
      return res.status(200).json({
        success: true,
        message: "Menu fetched successfully.",
        data: result,
      });
    } catch (error) {
      console.error("Error fetching menu:", error.message || error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
  };

// SubMenu API
export const createSubMenu = async (req, res) => {
    try {
      const { subMenuName, subMenuUrl, subMenuIcon, subMenuOrder, isActive, menuId } =
        req.body;

        if(!subMenuName) {
          return res.status(400).json({ success : false, message : "All fields(subMenuName, subMenuUrl, subMenuIcon) are required."})
        }
  
       await createSubMenuModel(
        subMenuName,
        subMenuUrl,
        subMenuIcon,
        subMenuOrder,
        isActive,
        menuId
      );
  
      return res.status(201).json({
        success: true,
        message: "Sub-menu created successfully.",
      });
    } catch (error) {
      console.error("Error creating sub-menu:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
        error,
      });
    }
  };
  
  export const getAllSubMenus = async (req, res) => {
    try {
      const { page, limit } = req.query;
      const result = await getAllSubMenusModel();
      if (result.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No sub-menus found.",
          data: [],
        });
      }
  
      if (page && limit) {
        const paginatedResult = paginate(result, page, limit);
  
        return res.status(200).json({
          success: true,
          message: "Sub-menus fetched successfully with pagination.",
          count: result.length,
          data: paginatedResult.data,
          pagination: paginatedResult.pagination,
        });
      }
      return res.status(200).json({
        success: true,
        message: "Sub-menus fetched successfully.",
        data: result,
      });
    } catch (error) {
      console.error("Error fetching sub-menus:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
  };
  
  export const getSubMenuById = async (req, res) => {
    try {
      const { subMenuId } = req.params;
  
      const result = await getSubMenuByIdModel(subMenuId);
      if (result.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No sub-menu found.",
          data: [],
        });
      }
      return res.status(200).json({
        success: true,
        message: "Sub-menu fetched successfully.",
        data: result,
      });
    } catch (error) {
      console.error("Error fetching sub-menu by ID:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
};
  
export const updateSubMenuById = async (req, res) => {
    try {
      const { subMenuId } = req.params;
      const { subMenuName, subMenuUrl, subMenuIcon, subMenuOrder, isActive } =
        req.body;
  
      const existingSubMenus = await getSubMenuByIdModel(subMenuId);
      const existingSubMenu = existingSubMenus[0];
  
      // Use old data if new data is not provided
      const updatedSubMenuName = subMenuName || existingSubMenu.sub_menu_name;
      const updatedSubMenuUrl = subMenuUrl || existingSubMenu.sub_menu_url;
      const updatedSubMenuIcon = subMenuIcon || existingSubMenu.sub_menu_icon;
      const updatedSubMenuOrder = subMenuOrder ?? existingSubMenu.sub_menu_order;
      const updatedIsActive = isActive ||  existingSubMenu.is_active;
  
      const result = await updateSubMenuByIdModel(
        updatedSubMenuName,
        updatedSubMenuUrl,
        updatedSubMenuIcon,
        updatedSubMenuOrder,
        updatedIsActive,
        subMenuId
      );
  
      return res.status(200).json({
        success: true,
        message: "Sub-menu updated successfully.",
      });
    } catch (error) {
      console.error("Error updating sub-menu:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
  };
  
export const deleteSubMenuById = async (req, res) => {
    try {
      const { subMenuId } = req.params;
  
      const result = await deleteSubMenuByIdModel(subMenuId);
  
      return res.status(200).json({
        success: true,
        message: "Sub-menu deleted successfully.",
      });
    } catch (error) {
      console.error("Error deleting sub-menu:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
};

// Role Permission API
export const createRolePermission = async (req, res) => {
    try {
      const rolePermissions = req.body;
  
      if (!Array.isArray(rolePermissions) || rolePermissions.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid input. Expected an array of role permissions.",
        });
      }
  
      await upsertRolePermissionsModel(rolePermissions);
  
      return res.status(201).json({
        success: true,
        message: "Role permissions upserted successfully.",
      });
    } catch (error) {
      console.error("Error upserting role permissions:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };
  
  
export const getAllRolePermissions = async (req, res) => {
    try {
      const result = await getAllRolePermissionsModel();
  
      if (result.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No role permissions found.",
          data: [],
        });
      }
  
      return res.status(200).json({
        success: true,
        message: "Role permissions fetched successfully.",
        count: result.length,
        data: result,
      });
    } catch (error) {
      console.error("Error fetching role permissions:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
  };
  
export const getRolePermissionById = async (req, res) => {
    try {
      const { rolePermissionId } = req.params;
  
      if (!rolePermissionId) {
        return res.status(400).json({
          success: false,
          message: "Role Permission ID is required.",
        });
      }
  
      const result = await getRolePermissionByIdModel(rolePermissionId);
  
      if (result.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No role permission found.",
          data: [],
        });
      }
  
      return res.status(200).json({
        success: true,
        message: "Role permission fetched successfully.",
        data: result,
      });
    } catch (error) {
      console.error("Error fetching role permission:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
};
  
export const updateRolePermissions = async (req, res) => {
    try {
      const updateData = req.body;
  
      if (!Array.isArray(updateData) || updateData.length === 0) {
        return res.status(400).json({
          success: false,
          message: "An array of objects with update data is required.",
        });
      }
  
      const updateResults = [];
  
      for (const data of updateData) {
        const { role_permission_id, ...updateFields } = data;
  
        if (!role_permission_id) {
          updateResults.push({
            role_permission_id: null,
            success: false,
            message: "role_permission_id is required for each object.",
          });
          continue;
        }
  
        if (Object.keys(updateFields).length === 0) {
          updateResults.push({
            role_permission_id,
            success: false,
            message: "No fields provided to update for this role_permission_id.",
          });
          continue;
        }
  
        try {
          const result = await updateRolePermissionModel(role_permission_id, updateFields);
  
          if (result.affectedRows === 0) {
            updateResults.push({
              role_permission_id,
              success: false,
              message: "Role permission not found.",
            });
          } else {
            updateResults.push({
              role_permission_id,
              success: true,
              message: "Role permission updated successfully.",
            });
          }
        } catch (error) {
          console.error(`Error updating role_permission_id ${role_permission_id}:`, error);
          updateResults.push({
            role_permission_id,
            success: false,
            message: "Internal server error while updating this role_permission_id.",
          });
        }
      }
  
      return res.status(200).json({
        success: true,
        results: updateResults,
      });
    } catch (error) {
      console.error("Error updating role permissions:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
};
  
  
export const deleteRolePermissionById = async (req, res) => {
    try {
      const { rolePermissionId } = req.params;
  
      if (!rolePermissionId) {
        return res.status(400).json({
          success: false,
          message: "Role Permission ID is required.",
        });
      }
  
      await deleteRolePermissionByIdModel(rolePermissionId);
  
      return res.status(200).json({
        success: true,
        message: "Role permission deleted successfully.",
      });
    } catch (error) {
      console.error("Error deleting role permission:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
};
  
export const getNavigationMenu = async (req, res) => {
    try {
      const { roleId } = req.params;
  
      if (!roleId) {
        return res.status(400).json({
          success: false,
          message: "role Id is required.",
        });
      }
  
      const data = await getNavigationMenuModel(roleId);
  
      const navigationMenu = {};
      data.forEach((row) => {
        if (row.is_main_menu === "Y") {
          // Add menu to navigation
          if (!navigationMenu[row.menu_id]) {
            navigationMenu[row.menu_id] = {
              menu_id: row.menu_id,
              menu_name: row.menu_name,
              menu_url: row.menu_link,
              menu_icon: row.menu_icon,
              menu_order: row.menu_order,
              menu_status: row.is_active,
              sub_menus: [],
            };
          }
        }
        if (row.is_sub_menu === "Y") {
          // Add submenu under the parent menu
          if (navigationMenu[row.menu_id]) {
            navigationMenu[row.menu_id].sub_menus.push({
              sub_menu_id: row.sub_menu_id,
              sub_menu_name: row.sub_menu_name,
              sub_menu_url: row.sub_menu_link,
              sub_menu_icon: row.sub_menu_icon,
              sub_menu_order: row.sub_menu_order,
              sub_menu_status: row.is_active,
            });
          }
        }
      });
  
      // Convert the grouped data into an array
      const navigationArray = Object.values(navigationMenu);
  
      return res.status(200).json({
        success: true,
        message: "Navigation menu fetched successfully.",
        data: navigationArray,
      });
    } catch (error) {
      console.error("Error fetching navigation menu:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
};

export const getPermission = async (req, res) => {
    try {
      const { roleId, subMenuUrl } = req.params;
  
      if (!roleId || !subMenuUrl) {
        return res.status(400).json({
          success: false,
          message: "Role id and Sub menu url are required.",
        });
      }
  
      const result = await getRolePermissionByIdModel(roleId, subMenuUrl);
  
      if (result.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No role permission found.",
          data: [],
        });
      }
  
      return res.status(200).json({
        success: true,
        message: "Role permission fetched successfully.",
        data: result,
      });
    } catch (error) {
      console.error("Error fetching role permission:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
};