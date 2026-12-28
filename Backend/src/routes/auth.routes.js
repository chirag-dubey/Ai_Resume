import express from "express";
import {registerController,loginController,logoutController,getMeController} from "../controller/user.controller.js"
import authUser from "../midddleware/auth.middleware.js"


const router=express.Router();

router.post("/register",registerController)
router.post("/login",loginController)
router.post("/logout",authUser,logoutController)
router.get("/me",authUser,getMeController)

export default router;
