import express from "express";
import { getCodesByGroup } from "../controllers/commonController.js";

const router = express.Router();
router.get("/:groupCode", getCodesByGroup);

export default router;
