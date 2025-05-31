import { IsMongoId, IsString } from "class-validator";

export class DeptDto{

    @IsMongoId()
    organizationId?:string;

    @IsString()
    deptType?:string;
    
    @IsString()
    deptName?:string
};