import { IsEmpty, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class ShiftDto{
    
    @IsOptional()
    @IsEnum(['General','Morning', 'Evening', 'Night'])
    @IsString({each: true})
    shiftName?:string;

    @IsString()
    @IsOptional()
    fromTime?:string

    @IsString()
    @IsOptional()
    toTime?:string
}