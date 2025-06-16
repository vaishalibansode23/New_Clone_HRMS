import { plainToInstance } from "class-transformer"
import { validate } from "class-validator";
import { NextFunction , Request , Response} from "express"

export const validateDto=
(validateDto:any)=>
    async (req:Request,res:Response,next:NextFunction):Promise<any>=>{
         const rowData=plainToInstance(validateDto,req.body);
         const errors=await validate(rowData);
        
        if(errors.length>0)
        {
            return res.status(400).json({message:'Validation Failed' ,errors});
        }
        console.log("in middleware");
        
        req.body=rowData;
        next();
    }

