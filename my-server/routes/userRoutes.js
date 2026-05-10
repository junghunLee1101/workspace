import express from "express";
import {
  getAllUsers,
  updateUser,
  deleteUser,
  createUser,
} from "../controllers/userController.js";

const router = express.Router();

// GET http://localhost:8080/api/users
router.get("/", getAllUsers);

router.post("/", createUser);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

export default router;
