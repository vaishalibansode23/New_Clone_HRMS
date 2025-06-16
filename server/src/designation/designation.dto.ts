import { IsMongoId, IsString } from "class-validator";

export class RoleDto{
    @IsMongoId()
    departmentId?:string;

    @IsString()
    roleName?:string;
}