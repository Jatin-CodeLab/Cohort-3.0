import { body,validationResult } from "express-validator";

export const registerValidator = [
	body("email")
		.exists()
		.withMessage("Email is required !")
		.bail()
		.trim()
		.isEmail()
		.withMessage("enter valid email"),
	body("name")
		.exists()
		.withMessage("name is required !")
		.bail()
		.isString()
		.withMessage("name must be a string")
		.trim()
		.isLength({ min: 2, max: 50 })
		.withMessage("name must me 2 and 50 between"),
	body("password")
		.exists()
		.withMessage("Password is required")
		.bail()
		.isString()
		.withMessage("password must be a string")
		.trim()
		.isLength({ min: 6 })
		.withMessage("password must be a string"),
	(req, res, next) => {
		const errors = validationResult(req);

		if (!errors.isEmpty()) {
			return res.status(400).json({
				message: "invalid request",
				errors: errors.array(),
			});
		}

		next();
	},
];

export const loginValidator = [
	body("email")
		.exists()
		.withMessage("Email is required !")
		.bail()
		.trim()
		.isEmail()
		.withMessage("enter valid email"),
	body("password")
		.exists()
		.withMessage("Password is required")
		.bail()
		.isString()
		.withMessage("password must be a string")
		.trim()
		.isLength({ min: 6 })
		.withMessage("password must be a string"),
	(req, res, next) => {
		const errors = validationResult(req);

		if (!errors.isEmpty()) {
			return res.status(400).json({
				message: "invalid data",
				errors: errors.array(),
			});
		}

		next();
	},
];