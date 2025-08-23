import { injectable } from "inversify";
import { Organization } from "./orgnization.model";
import { ParsedQs } from "qs";
import { queryBuilder } from "../utils/pagination.utils";

@injectable()
export class OrganizationRepo{

    deleteOrganization = async(orgId: string) =>{
          try {
                    console.log("Inside repository layer");
                    
                    const deletedOrg=await Organization.findById({_id:orgId});
                    if(deletedOrg)
                    {
                        await deletedOrg.deleteOne();
                          return {code:204,message:'deleted Successfully'};
                    }
                    return {code:404,message:'Organization not exist'};
          } catch (error) {
                return {code:500,message:"Internal Server Error"};
          }
        }
    
        updateOrganization= async (orgId: string , updatedLocation:string) =>{
          try {
                    const updatedData=await Organization.findByIdAndUpdate({_id:orgId},{location:updatedLocation});
                    if(updatedData)
                    {
                        return {code:204,message:'updated Successfully'};
                    }
                    return {code:404,message:'Organization not exist'};
          } catch (error) {
                return {code:500,message:"Internal Server Error"};
          }
        }
    
        getOneOrganization = async (orgId: string) =>{
          try {
                    const organization=await Organization.findById({_id:orgId});
                    if(organization)
                    {
                        return {code:200,data:Organization}
                    }
                    return {code:404,message:'Organization not exist'};
          } catch (error) {
                    return {code:500,message:"Internal Server Error"};
          }
        }
        gelAllOrganization = async (query:ParsedQs) =>{
          try {
                       const paginatedData = await queryBuilder(Organization, query, {
                        searchFields: ["location", "organizationName"],
                        filters: {},
                        sort: query.sort as string,
                        allowedSortFields: ["location", "organizationName"],
                        defaultSort: "organizationName",
                        page: Number(query.page),
                        limit: Number(query.limit),
                        });
                        return {data:paginatedData.data,meta:paginatedData.meta}
                    } catch (error) {
                      return { status: 500, message: "Internal Server Error" };
                    }
        }
    
         createOrganization = async (organizationName:string,location:string) => {
          try {
                const newOrganization=new Organization({organizationName,location});
                await newOrganization.save();
                return {status:201,message:'Success'};
          } catch (error) {
            
            return {status:500,message:'Internal Server Error',error}
          }
        }
    

}