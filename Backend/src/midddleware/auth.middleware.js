import jwt from "jsonwebtoken";
import TokenBlacklist from "../modal/tokenblacklist.js";

 async function authUser(req,res,next){
    const token=req.cookies.token;

    if(!token){
        return res.json({
            message:"No token Found"
        })
    }

    const isTokenBlacklisted= await TokenBlacklist.findOne({token});
    
    if(isTokenBlacklisted){
        return res.json({
            message:"Token is blacklisted"
        })
    }
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    req.user=decoded;
    next();
}
 export default authUser;   