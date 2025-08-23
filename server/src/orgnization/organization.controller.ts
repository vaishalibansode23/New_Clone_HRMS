import { inject } from 'inversify';
import { TYPES } from '../inversify/type.inversify';
import { OrganizationService } from './organization.service';
import { httpPost, httpGet, httpPatch, httpDelete, controller } from 'inversify-express-utils';
import { validateDto } from '../middleware/validateDto.middleware';
import { OrganizationDto } from './organization.dto';
import { Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { roleWiseAuthrization } from '../middleware/roleWiseAuthrization.middleware';

@controller('/api/organization')
export class OrganizationController{
    constructor(@inject(TYPES.OrganizationService) private organizationService: OrganizationService) {}

  //todo : Create Organization
  @httpPost('/create',/* validateDto(OrganizationDto),authMiddleware,roleWiseAuthrization('admin', 'admin-hr')*/)
  async createOrganization(req: Request, res: Response) {
    try {
      console.log("in cpntroller");
      const { organizationName, location } = req.body;
      console.log("Organization Name:", organizationName);
      console.log("Location Name:", location);

      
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
  @httpGet('/getall',/*authMiddleware,roleWiseAuthrization('admin', 'admin-hr')*/)
 async gelAllOrganization(req: Request, res: Response)
  {
    try {
            const organizations=await this.organizationService.gelAllOrganization(req.query);
            res.status(200).json({ message: 'Getting all records', data: organizations.data, meta: organizations.meta });  
    } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Get Organization By Id
  @httpGet('/getbyid/:orgId'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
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
  @httpPatch('/update/:orgId'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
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
  @httpDelete('/delete/:orgId'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
  async deleteOrganization(req: Request, res: Response)
  {
      try {
        const {orgId}=req.params;
        console.log("Inside repository layer",orgId);
        const deletedOrg=await this.organizationService.deleteOrganization(orgId);
        res.status(deletedOrg.code).json({message:deletedOrg.message});
      } catch (error) {
        res.status(500).json({message:'Internal Server Error'});
      }
  }

}