import { Router } from "express";
import { authentication } from "../middleware/auth.middleware.js";
import { addToCartvalidator } from "../validators/cart.validator.js";

const router = Router()

router.post('/', authentication,addToCartvalidator,)

export default router