import express from 'express';
import { addAdminTheme, getAdminTheme, getAdminThemeById, updateAdminTheme } from '../controllers/adminThemeManageController.js';

const router = express.Router();

router.post('/addAdminTheme', addAdminTheme);
router.put('/updateAdminTheme', updateAdminTheme);
router.get('/getAdminTheme', getAdminTheme);
router.get('/getAdminThemeById/:admin_theme_id', getAdminThemeById);

export default router;