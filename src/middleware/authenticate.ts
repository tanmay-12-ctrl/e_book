import { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import { verify, JwtPayload } from "jsonwebtoken";
import { config } from "../config/config";

export interface Authrequest extends Request {
  userId: string;
}

const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header("Authorization");
  if (!token) {
    return next(createHttpError(401, "Authorization token is required."));
  }

  const parsedToken = token.split(" ")[1];
  if (!parsedToken) {
    return next(createHttpError(401, "Invalid authorization header format."));
  }

  try {
    const decoded = verify(parsedToken, config.jwtSecret as string) as JwtPayload;

    const _req = req as Authrequest;
    _req.userId = decoded.sub as string;

    next();
  } catch {
    return next(createHttpError(401, "Token expired or invalid."));
  }
};

export default authenticate;
