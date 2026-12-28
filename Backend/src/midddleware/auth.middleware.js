
import jwt from "jsonwebtoken";
import TokenBlacklist from "../modal/tokenblacklist.js";

async function authUser(req, res, next) {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "No token found"
            });
        }

        const isTokenBlacklisted = await TokenBlacklist.findOne({ token });

        if (isTokenBlacklisted) {
            return res.status(401).json({
                message: "Token is blacklisted"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        console.log("Authentication Middleware Error:", error);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

export default authUser;
