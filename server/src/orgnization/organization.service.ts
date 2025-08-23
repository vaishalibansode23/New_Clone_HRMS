import { inject, injectable } from "inversify";
import { OrganizationRepo } from "./organization.repo";
import { TYPES } from "../inversify/type.inversify";
import { ParsedQs } from "qs";

@injectable()
export class OrganizationService{
    constructor(@inject(TYPES.OrganizationRepo) private organizationRepo: OrganizationRepo) {}
  
  deleteOrganization = async (orgId: string) =>{
    console.log("Inside service layer");
    return await this.organizationRepo.deleteOrganization(orgId);
  }
  updateOrganization= async (orgId: string , updatedLocation:string) =>{
    return await this.organizationRepo.updateOrganization(orgId, updatedLocation);
  }
  getOneOrganization = async(orgId: string) =>{
    return this.organizationRepo.getOneOrganization(orgId);
  }

  gelAllOrganization = async (query:ParsedQs) => {
    return this.organizationRepo.gelAllOrganization(query);
  };

  createOrganization = async (organizationName: string, location: string) => {
    return await this.organizationRepo.createOrganization(organizationName, location);
  };

}