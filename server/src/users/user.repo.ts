import { inject, injectable } from "inversify";
import { userModel } from "./user.model";
import bcrypt from "bcrypt";
import { getNextEmployeeId } from "./counter/getNextEmployeeId";
import { TYPES } from "../inversify/type.inversify";
import { DocumentationRepo } from "../documentation/documentation.repo";
import { Request } from "express";
import { AddressRepo } from "../address/address.repo";
import { upload } from "../config/multer.config";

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
        reportingManager,
        email,
        organizationId,
        departmentId,
        designationId,
        shiftId,
      } = data;

      //* Check user is exit or not
      const userExit = await userModel.find({ email });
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
        reportingManager: reportingManager,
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
        id: newUser._id
      };
    } catch (error) {
      console.log(error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Get all employee
  async getAllEmp() {
    try {
      const result = await userModel.find().populate({
        path: "designationId",
      });

      if (!result) {
        return { status: 404, message: "no data availabel" };
      }

      return { status: 200, message: "data fetch successfully", data: result };
    } catch (error) {
      return { status: 500, message: "Internal Server error" };
    }
  }

  //TODO: get by id
  async getEmpById(empId: string) {
    try {
      console.log(empId + "hiiiiii");

      const result = await userModel.find({ empId: empId }).populate({
        path: "designationId",
      });

      console.log(result);

      if (!result) {
        return { status: 404, message: "no data availabel" };
      }

      return { status: 200, message: "data fetch successfully", data: result };
    } catch (error) {
      return { status: 500, message: "Internal Server error" };
    }
  }

  //TODO: Emp delete by id
  async empDeleteById(empId: string) {
    try {
      const result = await userModel.findOneAndDelete({ empId: empId });
      if (!result) {
        return { status: 404, message: "Employee not found" };
      }

      return { status: 200, message: "Employee delete successfully" };
    } catch (error) {
      return { status: 500, message: "Internal Server error" };
    }
  }

  //TODO: Update employee
   async updateEmployee(empId: string, req: Request) {
    try {
      // Find user by empId
      const user = await userModel.findOne({ empId });
      if (!user) {
        return { status: 404, message: "User not found" };
      }

      //* Update user fields
      const userUpdateFields: any = {};
      if (req.body.firstName) userUpdateFields.firstName = req.body.firstName;
      if (req.body.middleName) userUpdateFields.middleName = req.body.middleName;
      if (req.body.lastName) userUpdateFields.lastName = req.body.lastName;
      if (req.body.gender) userUpdateFields.gender = req.body.gender;
      if (req.body.dob) userUpdateFields.dob = req.body.dob;
      if (req.body.doj) userUpdateFields.doj = req.body.doj;
      if (req.body.status) userUpdateFields.status = req.body.status;
      if (req.body.mobileNumber) userUpdateFields.mobileNumber = req.body.mobileNumber;
      if (req.body.organizationId) userUpdateFields.organizationId = req.body.organizationId;
      if (req.body.departmentId) userUpdateFields.departmentId = req.body.departmentId;
      if (req.body.designationId) userUpdateFields.designationId = req.body.designationId;
      if (req.body.shiftId) userUpdateFields.shiftId = req.body.shiftId;

      //* Update documentation if documentationId is present
      if (user.documentId) {
        await this.documentationRepo.updateDocument(user.documentId, req);
      }

      //* Update address if addressId is present
      if (user.addressId) {
        await this.addressRepo.updateAddress(user.addressId, req.body);
      }

      //* Update user
      const updatedUser = await userModel.findByIdAndUpdate(
        user._id,
        userUpdateFields,
        {
          new: true,
          runValidators: true,
        }
      )
      .populate("documentId")
      .populate("addressId")
      .populate("designationId")
      .populate("departmentId")
      .populate("organizationId")
      .populate("shiftId");

      return { status: 200, message: "User updated successfully", data: updatedUser };
    } catch (error) {
      console.log(error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Create HR
  async createHr(email: string, password: string) {
    try {
      const existingHr = await userModel.findOne({ email });
      console.log(existingHr);

      if (existingHr) {
        return { status: 409, message: `User Already Exist with id ${email}` };
      }
      //*auto generate empid
      const empId = await getNextEmployeeId();
      const hashedPassword = await bcrypt.hash(password, 10);
      //   console.log(hashedPassword);

      const newHr = new userModel({
        empId,
        email,
        password: hashedPassword,
        role: "admin-hr",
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
