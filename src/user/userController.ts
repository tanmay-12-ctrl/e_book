import {Request, Response,NextFunction } from "express";
import createHttpError from "http-errors";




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
    //process  logic
    //response
    res.json({message:"user created successfully"});

    };

export {createUser};