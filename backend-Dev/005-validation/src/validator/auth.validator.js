import { body, validationResult } from "express-validator";

export const registerValidation = [
	body("emial")
		.exists()
		.withMessage("Email is Required")
		.isEmail()
		.withMessage("Invalid email address"),
	body("phone")
		.exists()
		.withMessage("Phone number is required")
		.isMobilePhone("en-IN")
		.withMessage("Invalid Phone number"),
	body("password")
		.exists()
		.withMessage("Password is required")
		.trim()
		.isLength({ min: 6 })
		.withMessage("password atleast 6 characters long"),
	(req, res, next) => {
		const error = validationResult(req);

		if (!error.isEmpty()) {
			return res.status(400).json({
				message: "Invalid request",
				error: error.array(),
			});
		}
		next();
	},
];
