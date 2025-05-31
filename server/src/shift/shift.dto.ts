import { IsEmpty, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class ShiftDto{
    
    @IsOptional()
    @IsEnum(['General','morning', 'evening', 'night'])
    @IsString({each: true})
    shiftName?:string;

    @IsString()
    @IsOptional()
    time?:string
}