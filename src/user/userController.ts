import { User } from './userTypes';
import { Request, Response, NextFunction } from "express";
import createHttpError from "http-errors";
import userModel from "./userModel";
import bcrypt from "bcrypt";
import { sign } from "jsonwebtoken";
import { config } from "../config/config";

const createUser = async (req: Request, res: Response, next: NextFunction) => {

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return next(createHttpError(400, "all fields are required"));
  }

  try {
    const user = await userModel.findOne({ email });
    if (user) {
      return next(createHttpError(400, "user already exists"));
    }
  } catch (error) {
    return next(createHttpError(500, "error finding user"));
  }

  let hashedPassword: string;
  try {
    hashedPassword = await bcrypt.hash(password, 10);
  } catch (error) {
    return next(createHttpError(500, "error hashing password"));
  }

  let newUser: User;
  try {
    newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });
  } catch (error) {
    return next(createHttpError(500, "error creating user"));
  }

  try {
    const token = sign(
      { sub: newUser._id },
      config.jwtSecret as string,
      { expiresIn: "7d" }
    );

    return res.status(201).json({ accessToken: token });

  } catch (error) {
    return next(createHttpError(500, "error generating token"));
  }
};

const loginUser = async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return next(createHttpError(400, "email and password are required"));
    }

    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return next(createHttpError(400, "invalid email or password"));
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return next(createHttpError(400 , "invalid email or password"));
        }

        const token = sign(
            { sub: user._id },
            config.jwtSecret as string,
            { expiresIn: "7d" }
        );

        return res.status(200).json({ accessToken: token });

    } catch (error) {
        return next(createHttpError(500, "error logging in"));
    }
};



export { createUser, loginUser };
