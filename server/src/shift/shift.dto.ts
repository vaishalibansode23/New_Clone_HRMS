import { IsEmpty, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class ShiftDto{
    
    @IsOptional()
    @IsEnum(['General','Morning', 'Evening', 'Night'])
    @IsString({each: true})
    shiftName?:string;

    @IsString()
    @IsOptional()
    @IsEnum(['09 to 06','10 to 07','11 to 08','12 to 09'])
    @IsString({each: true})
    time?:string
}