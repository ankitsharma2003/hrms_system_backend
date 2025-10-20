import express from "express";
import 'dotenv/config.js'
import roleRoutes from "./role.js";
import menuRoutes from "./menu.js";
import adminThemeManageRoutes from "./adminThemeManage.js";
import authRoutes from "./auth.js";
import departments from "./departments.js";
import designations from "./designations.js";
import leaveTypes from "./leaveTypes.js";


const router = express.Router();

const apiVersion = process.env.API_VERSION;

router.use(`${apiVersion}`, roleRoutes);
router.use(`${apiVersion}`, menuRoutes);
router.use(`${apiVersion}`, adminThemeManageRoutes);
router.use(`${apiVersion}`, authRoutes);
router.use(`${apiVersion}`, departments);
router.use(`${apiVersion}`, designations);
router.use(`${apiVersion}`, leaveTypes);


export default router;