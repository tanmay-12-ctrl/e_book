import {Request, Response,NextFunction } from "express";
import createHttpError from "http-errors";
import  userModel  from "./userModel";
import bcrypt from "bcrypt";
import { sign } from "jsonwebtoken";
import { config } from "../config/config";


const createUser=async(
    req:Request,
    res:Response,
    next:NextFunction
)=>{
    const{name,email,password}=req.body;

    //validation of data
    if(!name || !email || !password){
        const error= createHttpError(400,"all fields are required");
        return next(error);
    }
    //database calls
    const user =await userModel.findOne({email:email});
    if(user){
        const error= createHttpError(400,"user already exists");
        return next(error);
    }
    //passwordhashing for storing in db

    const hashedPassword=await bcrypt.hash(password,10);
    const newUser= await userModel.create({
        name,
        email,
        password:hashedPassword,
    });
    //token generation
    const token=sign({sub:newUser._id},config.jwtSecret as string,{
        expiresIn:'7d',
                  
    });


    //response
    res.json({accessToken:token});
};

export {createUser};