import express from "express";
import { createDepartment, deleteDepartment, getAllDepartments, getDepartmentById, updateDepartment, updateStatus, getActiveDepartments } from "../controllers/departmentsController.js";
import validateRequest from "../middlewares/validateRequest.js";
import { createDepartmentSchema, updateDepartmentSchema } from "../validations/departmentValidation.js";
import { apiLimiter } from "../utils/rateLimiter.js";

const router = express.Router();

// Departments collection
router.post('/departments', apiLimiter, validateRequest(createDepartmentSchema), createDepartment);
router.get('/departments', apiLimiter, getAllDepartments);

// Departments by ID
router.put('/departments/:departmentUuid', apiLimiter, validateRequest(updateDepartmentSchema), updateDepartment);
router.patch('/departments/status/:departmentUuid', apiLimiter, validateRequest(updateDepartmentSchema), updateStatus);
router.delete('/departments/:departmentUuid', apiLimiter, deleteDepartment);
router.get('/departments/:departmentUuid', apiLimiter, getDepartmentById);

//  Departments (filter endpoint)
router.get('/activeDepartments', apiLimiter, getActiveDepartments);

export default router;