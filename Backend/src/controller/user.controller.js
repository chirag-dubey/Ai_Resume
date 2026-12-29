import userModal from "../modal/user.modal.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import TokenBlacklist from "../modal/tokenblacklist.js";

/**
 * @name registerController
 * @description register the user
 * @acess private
 */     
async function registerController(req,res){
  const {username, password,email}=req.body;

  if(!username||!password||!email){
    return res.json({
        message:"Please provide the all the necssory field"
    })
  }

  const isUserExist=await userModal.findOne({
    $or:[
        {username},
        {email}
    ]
  })

  if(isUserExist){
    return res.status(409).json({
        success: false,
        message: "User with this email ID is already registered."
    });
}
   const hash=await bcrypt.hash(password,10);

   const User=await userModal.create({
    username,email,
    password:hash
   })

   const token= jwt.sign({id:User._id},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
   )

   res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 24 * 60 * 60 * 1000
});

   return res.json({
    message:"User created sucessfully",
    user:{
       _id:User._id,
       username:User.username,
       email:User.email
    }
   })

 }
/**
 * @name loginController
 * @description login the user
 * @acess private
 */   
async function loginController(req,res){
    const{ email,password}=req.body;

    const user=await userModal.findOne({email})

    if (!user) {
    return res.status(401).json({
        message: "Invalid email or password"
    });
}

    const isPasswordMatch=await bcrypt.compare(password,user.password)
    
    if (!isPasswordMatch) {
    return res.status(401).json({
        message: "Invalid email or password"
    });
}

    const token =jwt.sign({
        id:user._id            
    },process.env.JWT_SECRET,{expiresIn:"1d"})

     res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 24 * 60 * 60 * 1000
});

     return res.json({
        message:"User logged in sucessfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
     })
 
    }

/**
 * @name logoutController
 * @description logout the current logged in user
 * @acess private
 */    

async function logoutController(req,res){
    const token=req.cookies.token;
    if(!token){
        return res.json({
            message:"no token found"
        })
    }
   const decoded = jwt.verify(token,process.env.JWT_SECRET);
   const blacklistedToken=await TokenBlacklist.create({token});
    req.user=decoded;
   res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none"
});
   return res.json({
    message:"User logged out successfully"
   })
}

/**
 * @name getMeController 
 * @description give info about the current pgged in user
 * @acess private
 */
async function getMeController(req, res) {
    const user = await userModal.findById(req.user.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    return res.status(200).json({
        message: "User info fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}


 export {registerController,loginController,logoutController,getMeController}