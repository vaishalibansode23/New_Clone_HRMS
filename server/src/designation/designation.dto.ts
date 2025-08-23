import { IsMongoId, IsString } from "class-validator";

export class RoleDto{
    @IsMongoId()
    @IsString()
    departmentId?:string;

    @IsString()
    roleName?:string;
}