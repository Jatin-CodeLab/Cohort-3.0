import { body, validationResult } from "express-validator";

export const addToCartvalidator = [
	body("productId")
		.exists()
		.withMessage("Product Id is required !")
		.bail()
		.isString()
		.withMessage("Product Id must be a String")
		.bail()
		.isMongoId()
		.withMessage("Product Id must be a valid Mongo Id"),
	body("quantity")
		.exists()
		.withMessage("quantityis required !")
		.bail()
		.isInt({ min: 1 })
		.withMessage("quantity ho ni chahiye 0 se badi"),
	body("size")
		.exists()
		.withMessage("size is required !")
		.bail()
		.isString()
		.withMessage("Size must be a String")
		.bail()
		.isIn(["XS", "S", "M", "L", "XL", "XXL"])
		.withMessage("size in me se hi honi chahiye XS, S, M, L, XL, XXL"),
	(req, res, next) => {
		const errors = validationResult(req);

		if (!errors.isEmpty()) {
			res.status(400).json({
				message: "validation failed",
				errors: errors.array(),
			});
        }
        next()
	},
];
