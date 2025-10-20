import express from "express";
import { createDesignations, deleteDesignationsById, getActiveDesignations, getAllDesignations, getDesignationsById, updateDesignations, updateStatus } from "../controllers/designationsController.js";
import validateRequest from "../middlewares/validateRequest.js";
import { designationSchema, updateDesignationSchema } from "../validations/designationsValidation.js";

const router = express.Router();

// Designations collection
router.post('/designations', validateRequest(designationSchema),  createDesignations);
router.get('/designations', getAllDesignations);

// Designations by ID collection
router.put('/designations/:designationUuid', validateRequest(updateDesignationSchema), updateDesignations);
router.patch('/designations/status/:designationUuid', updateStatus);
router.delete('/designations/:designationUuid', deleteDesignationsById);
router.get('/designations/:designationUuid', getDesignationsById);

// Designations (filter endpoint)
router.get('/designations/active', getActiveDesignations);

export default router;