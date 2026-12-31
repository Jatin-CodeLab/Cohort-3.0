import { Router } from "express";
import { authentication } from "../middleware/auth.middleware.js";

const router = Router()

router.post('/', authentication,)

export default router