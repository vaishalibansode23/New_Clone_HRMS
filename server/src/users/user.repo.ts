import { inject, injectable } from "inversify";
import { userModel } from "./user.model";
import bcrypt from "bcrypt";
import { getNextEmployeeId } from "./counter/getNextEmployeeId";
import { TYPES } from "../inversify/type.inversify";
import { DocumentationRepo } from "../documentation/documentation.repo";
import { Request ,Response} from "express";
import { AddressRepo } from "../address/address.repo";
import { LeaveController } from "../leave/leave.controller";
import { teamModel } from "../team/team.model";
import { shiftRequestModel } from "../shift/shiftRequest.model";
import { Shift } from "../shift/shift.model";
import { ParsedQs } from "qs";
import { queryBuilder } from "../utils/pagination.utils";



@injectable()
export class UserRepo {
  getAllEmployees = async (query:ParsedQs) =>{
    try {
          const paginatedData = await queryBuilder(userModel, query, {
                  searchFields: ["firstName","roleName","organizationName","location","deptType","deptName","shiftName"],
                 // filters: {},
                  page: Number(query.page),
                  limit: Number(query.limit),
                  sort: query.sort as string,
                  allowedSortFields: [
                    "firstName",
                    "organizationId.organizationName",
                    "organizationId.location",
                    "departmentId.deptType",
                    "departmentId.deptName",
                    "designationId.roleName",
                    "shiftId.shiftName",
                  ],
                  defaultSort: "firstName",
                 // lookups:[],
//                  lookups: [
//   // 1. Lookup Organization from User
//   {
//     from: "organizations",
//     localField: "organizationId",
//     foreignField: "_id",
//     as: "organizationId",
//     unwind: true,
//     projectFields: ["organizationName", "location"]
//   },
//   // 2. Lookup Department from User
//   // {
//   //   from: "depts",
//   //   localField: "departmentId",
//   //   foreignField: "_id",
//   //   as: "departmentId",
//   //   unwind: true,
//   //   projectFields: ["deptName", "deptType", "organizationId"]
//   // },
//   // 3. Lookup Role from User
//   // {
//   //   from: "roles",
//   //   localField: "designationId",
//   //   foreignField: "_id",
//   //   as: "designationId",
//   //   unwind: true,
//   //   projectFields: ["roleName", "departmentId"]
//   // },
//   // 4. Lookup Shift from User
//   {
//     from: "shifts",
//     localField: "shiftId",
//     foreignField: "_id",
//     as: "shiftId",
//     unwind: true,
//     projectFields: ["shiftName"]
//   }
// ]
});
                return { data: paginatedData.data, meta: paginatedData.meta };
    } catch (error) {
      
    }
  }
  createNewAdmin = async (firstName: string, email: string, generatedPassword: string, role: string) =>{
    try {
          const isExist=await userModel.findOne({email})
          if(!isExist)
          {
            const hashedPassword=await bcrypt.hash(generatedPassword,10);
            const newAdmin=new userModel({
              firstName,
              email,
              password:hashedPassword,
              role
            });
            await newAdmin.save();
            return {status:201,message:'Admin Successfully created'};
          }
            return {status:409,message:'EmailId Already exist'};
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  }
   changePassword = async (
    userId: string,
    oldPassword: string,
    newPassword: string
  ) => {
    try {
      const user = await userModel.findById({ _id: userId });
      console.log(user);
      console.log("in Repo layer og employee");
      if (!user) {
        return { status: 404, message: "User not Found" };
      }
      const isMatched = await bcrypt.compare(oldPassword, user.password);
      if (!isMatched) {
        return { status: 401, message: "Old password not valid" };
      }
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      const updatedPassword = await userModel.findByIdAndUpdate(
         userId,
        { password: hashedPassword },
        {new:true}
      );
      return {
        status: 200,
        message: "successfully changed",
        data: updatedPassword,
      };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  };
  updateShift = async (shiftRequestId: string, shiftStatus: string, shiftTime: any, shiftName: any) =>{
    try {
          const shiftRequest=await shiftRequestModel.findById({_id:shiftRequestId});
          if(shiftRequest)
          {
            const updatedShiftRequest=await shiftRequestModel.updateOne({status:shiftStatus},{new:true});
            if(shiftStatus === 'Approved')
            {
              const userId=shiftRequest.empId;
              const updatedEmp=await userModel.findOne({empId:userId});
              let shift;
              if(updatedEmp)
              {
                shift = await Shift.findOne({ shiftName, shiftTime });
             if (shift) {
            // Update the employee's shiftId
              await userModel.updateOne(
              { empId: userId },
              { $set: { shiftId: shift._id } }
            );
            }
            }
            return {statusCode:200,message:'Successfully updated',data:shift}
           }
           return {statusCode:200,message:'Successfully updated'};
          }
          return {statusCode:404,message:'Shift Request Not Found'};
    } 
    catch (error) {
      return {statusCode:500,message:'Internal Server Error'}
    }
  }
  constructor(
    @inject(TYPES.DocumentationRepo)
    private documentationRepo: DocumentationRepo,
    @inject(TYPES.AddressRepo) private addressRepo: AddressRepo,
    @inject(TYPES.LeaveController) private leaveController:LeaveController
  ) {}

  //TODO:Create user
  async createUser(data: any, req: Request, password: string) {
    try {
      const {
        firstName,
        middleName,
        lastName,
        gender,
        dob,
        doj,
        status,
        mobileNumber,
        role,
        reportingManager,
        email,
        organizationId,
        departmentId,
        designationId,
        shiftId,
      } = data;
      
      //* Check user is exit or not
      const userExit = await userModel.find({email});
      console.log(userExit);
      
      if (userExit.length !== 0) {
        return { status: 409, message: `User Already Exist with id ${email}` };
      }

      let document_id;
      let address_Id;

      if (role !== "Admin") {
        //* This method call the documentationRepo method for fetching document id
        const document = await this.documentationRepo.saveDocument(req);
        document_id = document._id;

        //* This method call the addressRepo method for fetching address id
        const address = await this.addressRepo.saveAddress(data);
        address_Id = address._id;
      }

     
      //*auto generate empid
      const empId = await getNextEmployeeId();

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = new userModel({
        empId,
        firstName,
        middleName,
        lastName,
        gender,
        dob,
        doj,
        status,
        mobileNumber,
        role,
        reportingManager,
        email,
        password: hashedPassword,
        documentId: document_id,
        organizationId,
        departmentId,
        designationId,
        shiftId,
        addressId: address_Id,
      });
      const saveUser = await newUser.save();
      if(role == 'Employee' || role == 'Jr-Hr')
      {
        const team=await teamModel.findOne({reportingManager})
      await userModel.updateOne(
        { $set: { teamId: team?._id } },
        {new:true}
      );
      }
      return {
        status: 201,
        message: `${saveUser.role} created successfully`,
        data: saveUser,
      };
    } catch (error) {
      console.log(error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

   //TODO: Create HR
    async  createHr(email: string, password: string){
      try {
        const existingHr = await userModel.findOne({ email });
        console.log(existingHr);
        
        if (existingHr) {
          return { status: 409, message: `User Already Exist with id ${email}`};
        }
        //*auto generate empid
        const empId = await getNextEmployeeId();
        const hashedPassword = await bcrypt.hash(password, 10);
     //   console.log(hashedPassword);
        
        const newHr = new userModel({
          empId,
          email,
          password: hashedPassword,
          role:"admin-hr"
        });
        console.log(newHr);
        
        const saveHr = await newHr.save(); 
     //   console.log(saveHr);
        
        return { status: 201, message: "HR created", data: saveHr };
      } catch (error) {
        console.log(error);
        return { status: 500, message: "Internal Server error" };
      }
    }

}
