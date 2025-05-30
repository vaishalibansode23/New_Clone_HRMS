import { IsMongoId, IsString } from "class-validator";

export class RoleDto{
    @IsMongoId()
    deptId?:string;

    @IsString()
    roleName?:string;
}