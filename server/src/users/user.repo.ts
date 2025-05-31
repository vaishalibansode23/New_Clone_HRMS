import { inject, injectable } from "inversify";
import { userModel } from "./user.model";
import bcrypt from "bcrypt";
import { getNextEmployeeId } from "./counter/getNextEmployeeId";
import { TYPES } from "../inversify/type.inversify";
import { DocumentationRepo } from "../documentation/documentation.repo";
import { Request } from "express";
import { AddressRepo } from "../address/address.repo";



@injectable()
export class UserRepo {
  constructor(
    @inject(TYPES.DocumentationRepo)
    private documentationRepo: DocumentationRepo,
    @inject(TYPES.AddressRepo) private addressRepo: AddressRepo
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

      if (status !== "admin") {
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
    async createHr(email: string, password: string){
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
