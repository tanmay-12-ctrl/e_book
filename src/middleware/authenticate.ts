import { Request, Response, NextFunction } from "express";
import createHttpError from "http-errors";
import { verify } from "jsonwebtoken";
import { config } from "../config/config";

export interface Authrequest extends Request {
  userId?: string;
}

const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.header("Authorization");
    //console.log("HEADERS ===>", req.headers);


    if (!token) {
      return next(createHttpError(401, "authorization token required"));
    }

    

    
try{
    const parsedToken = token.split(" ")[1];
    const decoded = verify(parsedToken!, config.jwtSecret as string)  ;
    const _req = req as Authrequest;
    _req.userId = decoded.sub as string;


// eslint-disable-next-line @typescript-eslint/no-unused-vars
} catch(err){
    return next(createHttpError(401, "invalid or expired token"));
}
    

    next();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    return next(createHttpError(401, "invalid or expired token"));
  }
};

export default authenticate;
