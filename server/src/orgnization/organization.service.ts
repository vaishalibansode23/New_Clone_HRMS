import { inject, injectable } from "inversify";
import { OrganizationRepo } from "./organization.repo";
import { TYPES } from "../inversify/type.inversify";

@injectable()
export class OrganizationService{
    constructor(@inject(TYPES.OrganizationRepo) private organizationRepo: OrganizationRepo) {}
  
  deleteOrganization = async (orgId: string) =>{
    return await this.organizationRepo.deleteOrganization(orgId);
  }
  updateOrganization= async (orgId: string , updatedLocation:string) =>{
    return await this.organizationRepo.updateOrganization(orgId, updatedLocation);
  }
  getOneOrganization = async(orgId: string) =>{
    return this.organizationRepo.getOneOrganization(orgId);
  }

  gelAllOrganization = async () => {
    return this.organizationRepo.gelAllOrganization();
  };

  createOrganization = async (organizationName: string, location: string) => {
    return await this.organizationRepo.createOrganization(organizationName, location);
  };

}