import User from "../models/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


// REGISTER route
export const registerUser=async(req,res)=>{
    try{
        const {username, email, password}=req.body
        if(!username||!email||!password){
            res.status(400)
            res.json({message:"All fields required"})
            return
        }
        const existingUser=await User.findOne({email})
        if(existingUser){
            res.status(400)
            res.json({message:'User aleardy exists'})
            return
        }

        const hashPassword=await bcrypt.hash(password,10)
        const user=await User.create({
            username,
            email, 
            password:hashPassword
        })
        res.status(201)
        res.json({message:'User created successfully',user})
    }catch(err){
        res.status(500)
        res.json({message:err.message})
    }

}

// LOGIN route

export const loginUser=async(req,res)=>{
    try{
       const {email , password}=req.body

       if(!email|| !password){
        res.status(400)
        res.json({message:'All fileds are required'})
        return
       }

       const user=await User.findOne({email})
       if(!user){
        res.status(401)
        res.json({message:'Unauthorized user credentials'})
        return
       }

       const isPasswordMatch=await bcrypt.compare(password,user.password)
       if(!isPasswordMatch){
        res.status(401)
        res.json({message:'Unauthorized user credentials'})
        return
       }

       const token=jwt.sign(
        // payload
        {id:user._id, email:user.email, username:user.username},
        process.env.JWT_SECRET,
        {expiresIn:'1h'}
       )
       res.json({token})
       return
    }
    catch(err){
       res.status(500)
       res.json({message:err.message})
       return
    }
}


// PROFILE route

export const getProfile=async(req,res)=>{
    res.json({
        id:req.user.id,
        email:req.user.email,
        username:req.user.username
    })
}