import { IsDate, IsDateString, IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class LeaveDto{
    

    @IsString()
    @IsNotEmpty()
    empId?:string;

    @IsString()
    @IsNotEmpty()
    empName?:string;

    @IsEnum(['Sick Leave' , 'Casual Leave'])
    @IsString({each:true})
    leaveType?:string;

    @IsString()
    @IsNotEmpty()
    day?:string;

    @IsDateString()
    @IsNotEmpty()
    fromDate?:string;

    @IsDateString()
    @IsNotEmpty()
    toDate?:string;

    @IsString()
    @IsNotEmpty()
    reason?:string;

//     @IsNumber()
//     @IsOptional()
//     currentMonthLeave?:number;

//     @IsNumber()
//     @IsOptional()
//     balanceLeave?:number;

//    @IsEnum(['Pending' , 'Approved' , 'Rejected']) 
//    @IsString({each:true})
//    @IsOptional()
//    leaveStatus?:string 
}