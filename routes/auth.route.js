import express from "express";

import { z } from "zod";
import { validateRequest } from "zod-express-middleware";
import { loginUser, registerUser } from "../controllers/auth.controller.js";
import { loginSchema, registerSchema } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/register",
  validateRequest({ body: registerSchema }),
  registerUser
);
router.post("/login", validateRequest({ body: loginSchema }), loginUser);

export default router;
