import express, { NextFunction } from 'express';

import globalErrorHandler from './middleware/globalErrorHandler';

const app = express();

app.get('/',(req,res,next)=>{

    res.json({message:"welcome"});
});


app.use(globalErrorHandler);

export  default app;
