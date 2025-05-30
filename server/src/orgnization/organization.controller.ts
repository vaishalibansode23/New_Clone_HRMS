import { inject } from 'inversify';
import { TYPES } from '../inversify/type.inversify';
import { OrganizationService } from './organization.service';
import { httpPost, httpGet, httpPatch, httpDelete } from 'inversify-express-utils';
import { validateDto } from '../middleware/validateDto.middleware';
import { OrganizationDto } from './organization.dto';
import { Request, Response } from 'express';

export class OrganizationController{
    constructor(@inject(TYPES.OrganizationService) private organizationService: OrganizationService) {}

  //todo : Create Organization
  @httpPost("/create/organization", validateDto(OrganizationDto))
  async createOrganization(req: Request, res: Response) {
    try {
      const { organizationName, location } = req.body;
      const org = await this.organizationService.createOrganization(
        organizationName,
        location
      );
      res.status(org.status).json({ message: org.message });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Get All Organizations
  @httpGet('/getall/organization')
 async gelAllOrganization(req: Request, res: Response)
  {
    try {
            const organizations=await this.organizationService.gelAllOrganization();
            res.status(organizations.code).json({data:organizations.data});
    } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Get Organization By Id
  @httpGet('/getbyid/organization/:id')
  async getOneOrganization(req: Request, res: Response)
  {
    try {
          const {orgId}=req.params;
          const organization=await this.organizationService.getOneOrganization(orgId);
          res.status(organization.code).json({data:organization.data,message:organization.message});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Update Organization
  @httpPatch('/update/organization/:id')
  async updateOrganization(req: Request, res: Response)
  {
    try {
         const {orgId}=req.params; 
         const {updatedLocation}=req.body;
         const updatedOrg=await this.organizationService.updateOrganization(orgId,updatedLocation);
        res.status(updatedOrg.code).json({message:updatedOrg.message});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Delete Organization
  @httpDelete('/delete/organization')
  async deleteOrganization(req: Request, res: Response)
  {
      try {
        const {orgId}=req.params;
        const deletedOrg=await this.organizationService.deleteOrganization(orgId);
        //res.status(deletedOrg.code).json({message:deletedOrg.message});
      } catch (error) {
        res.status(500).json({message:'Internal Server Error'});
      }
  }

}