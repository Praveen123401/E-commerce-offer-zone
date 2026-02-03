import Jwt from "jsonwebtoken";
import User from "../model/userModel.js";

export const isAuthenticated = async (req, res, next) => {
	try {
		const authHeader = req.headers.authorization;
		if (!authHeader || !authHeader.startsWith("Bearer ")) {
			return res.status(401).json({ success: false, message: "Authorization token missing or invalid" });
		}

		const token = authHeader.split(" ")[1];
		let decoded;

		try {
			decoded = Jwt.verify(token, process.env.SECRET_key || process.env.JWT_SECRET || process.env.secretkey);
		} catch (error) {
			if (error && error.name === "TokenExpiredError") {
				return res.status(400).json({ success: false, message: "The registration Token has expired" });
			}
			return res.status(400).json({ success: false, message: "Token validation failed" });
		}

		const user = await User.findById(decoded.userId);
		if (!user) return res.status(404).json({ success: false, message: "User not found" });

		req.id = user._id;
		req.user = user;
		return next();
	} catch (error) {
		return res.status(500).json({ success: false, message: error.message });
	}
};

