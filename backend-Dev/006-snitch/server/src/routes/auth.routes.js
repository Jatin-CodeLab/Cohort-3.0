import { Router } from "express";
import {
	registerValidator,
	loginValidator,
} from "../validators/auth.validator.js";
import {
	register,
	login,
	refresh,
	getMe,
} from "../controller/auth.controller.js";
import { authentication } from "../middleware/auth.middleware.js";

const router = Router()

router.post("/register", registerValidator, register);

router.post('/login',loginValidator,login)

router.post("/refresh", refresh);

router.get("/me", authentication, getMe);

export default router