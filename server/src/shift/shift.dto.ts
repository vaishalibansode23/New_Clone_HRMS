import { IsString } from "class-validator";

export class ShiftDto{
    @IsString()
    shiftName?:string;

    @IsString()
    time?:string
}