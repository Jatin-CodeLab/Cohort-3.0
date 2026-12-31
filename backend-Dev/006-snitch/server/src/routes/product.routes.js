import { Router } from "express";
import { authentication } from "../middleware/auth.middleware.js";
import { createProductValidator } from "../validators/product.validator.js";
import {
	createProduct,
	listAllProduct,
} from "../controller/product.controller.js";
import multer from "multer";

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        files:4,
        fileSize:1 * 1024 *1024 // 1MB
    }
 });

const router = Router();

router.post(
	"/",
	authentication,
	(req, res, next) => {
		if (req.user.role !== "seller") {
			return res.status(403).json({
				message: "user is not authorize to create products",
			});
		}
		next();
	},
	upload.array("images"),
	(req, res, next) => {
		req.body?.price && (req.body.price = JSON.parse(req.body.price));
		req.body?.sizes && (req.body.sizes = JSON.parse(req.body.sizes));

		next();
    },
    createProductValidator,
	createProduct,
);

router.get("/", authentication, listAllProduct);

export default router;
