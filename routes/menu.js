import express from "express";
import {
  createMenu,
  createRolePermission,
  createSubMenu,
  deleteMenuById,
  deleteRolePermissionById,
  deleteSubMenuById,
  getAllMenus,
  getAllMenusWithSubmenus,
  getAllRolePermissions,
  getAllSubMenus,
  getMenuById,
  getMenusWithSubmenus,
  getNavigationMenu,
  getPermission,
  getRolePermissionById,
  getSubMenuById,
  getSubMenuByMenuId,
  updateMenuById,
  updateRolePermissions,
  updateSubMenuById,
} from "../controllers/menuController.js";

const router = express.Router();

// Menu Routes
router.post("/addMenu", createMenu);
router.get("/getAllMenus", getAllMenus);
router.get("/getMenuById/:menuId", getMenuById);
router.put("/updateMenuById/:menuId", updateMenuById);
router.delete("/deleteMenuById/:menuId", deleteMenuById);
router.get('/nav-menus-submenus', getMenusWithSubmenus);
router.get('/allNavMenusSubmenus', getAllMenusWithSubmenus);
router.get('/getSubMenuByMenuId/:menuId', getSubMenuByMenuId);

// SubMenu Routes
router.post("/addSubMenu", createSubMenu);
router.get("/getAllSubMenus", getAllSubMenus);
router.get("/getSubMenuById/:subMenuId", getSubMenuById);
router.put("/updateSubMenuById/:subMenuId", updateSubMenuById);
router.delete("/deleteSubMenuById/:subMenuId", deleteSubMenuById);

// Role Permission
router.post("/addRolePermission", createRolePermission);
router.get("/getAllRolePermissions", getAllRolePermissions);
router.get("/getRolePermissionById/:rolePermissionId", getRolePermissionById);
router.put("/updateRolePermissionById", updateRolePermissions);
router.delete("/deleteRolePermissionById/:rolePermissionId",deleteRolePermissionById);
router.get("/getNavigationMenu/:roleId", getNavigationMenu);
router.get('/getPermission/:roleId/:subMenuUrl', getPermission);

export default router;
