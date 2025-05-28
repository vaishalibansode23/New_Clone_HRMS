import { inject } from "inversify";
import { injectable } from "inversify";
import { HrRepo } from "./hr.repo";
import { TYPES } from "../inversify/type.inversify";

@injectable()
export class HrService {

  constructor(@inject(TYPES.hrRepo) private hrRepo: HrRepo) {}
  
  deleteOrganization = async (orgId: string) =>{
    return await this.hrRepo.deleteOrganization(orgId);
  }
  updateOrganization= async (orgId: string , updatedLocation:string) =>{
    return await this.hrRepo.updateOrganization(orgId, updatedLocation);
  }
  getOneOrganization = async(orgId: string) =>{
    return this.hrRepo.getOneOrganization(orgId);
  }

  gelAllOrganization = async () => {
    return this.hrRepo.gelAllOrganization();
  };

  createOrganization = async (organizationName: string, location: string) => {
    return await this.hrRepo.createOrganization(organizationName, location);
  };

  gelAllDepartments=async() =>{
    return await this.hrRepo.gelAllDepartments();
  }
  
  createDepartment = async (
    organizationName: string,
    deptType: string,
    deptName: string
  ) => {
    return await this.hrRepo.createDepartment(
      organizationName,
      deptType,
      deptName
    );
  };

  createShift = async (shiftName: string, time: string) => {
    return this.hrRepo.createShift(shiftName, time);
  };

  createRole(departmentName: string, roleName: string) {
    return this.hrRepo.createRole(departmentName, roleName);
  }
  
  
}
