import mongoose from "mongoose";
import { type } from "node:os";

const userSchema = new mongoose.Schema({
	email : {
		type: String,
		required: true,
		unique: true,
	},
	phone : {
		type: String,
		required: true,
		unique: true,
	},
	passwordHash : {
		type: String,
		required: true,
	},
});

const userModel = mongoose.model('users', userSchema)

export default userModel