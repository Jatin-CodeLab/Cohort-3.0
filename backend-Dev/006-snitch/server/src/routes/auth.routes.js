import { Router } from "express";
import { registervalidator } from "../validators/auth.validator.js";
import { register } from "../controller/auth.controller.js";

const router = Router()

router.post("/register", registervalidator, register);

export default router