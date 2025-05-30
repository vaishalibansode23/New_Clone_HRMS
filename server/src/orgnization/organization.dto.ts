
import {IsString} from 'class-validator'
export class OrganizationDto{
    
    @IsString()
    organizationName?:string;


    @IsString()
    location?:string;
}