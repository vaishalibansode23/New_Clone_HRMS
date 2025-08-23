"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepo = void 0;
const inversify_1 = require("inversify");
const user_model_1 = require("./user.model");
const bcrypt_1 = __importDefault(require("bcrypt"));
const getNextEmployeeId_1 = require("./counter/getNextEmployeeId");
const type_inversify_1 = require("../inversify/type.inversify");
const documentation_repo_1 = require("../documentation/documentation.repo");
const address_repo_1 = require("../address/address.repo");
const leave_controller_1 = require("../leave/leave.controller");
const team_model_1 = require("../team/team.model");
const shiftRequest_model_1 = require("../shift/shiftRequest.model");
const shift_model_1 = require("../shift/shift.model");
const pagination_utils_1 = require("../utils/pagination.utils");
let UserRepo = class UserRepo {
    constructor(documentationRepo, addressRepo, leaveController) {
        this.documentationRepo = documentationRepo;
        this.addressRepo = addressRepo;
        this.leaveController = leaveController;
        this.getAllEmployees = async (query) => {
            try {
                const paginatedData = await (0, pagination_utils_1.queryBuilder)(user_model_1.userModel, query, {
                    searchFields: ["firstName", "roleName", "organizationName", "location", "deptType", "deptName", "shiftName"],
                    // filters: {},
                    page: Number(query.page),
                    limit: Number(query.limit),
                    sort: query.sort,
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
            }
            catch (error) {
            }
        };
        this.createNewAdmin = async (firstName, email, generatedPassword, role) => {
            try {
                const isExist = await user_model_1.userModel.findOne({ email });
                if (!isExist) {
                    const hashedPassword = await bcrypt_1.default.hash(generatedPassword, 10);
                    const newAdmin = new user_model_1.userModel({
                        firstName,
                        email,
                        password: hashedPassword,
                        role
                    });
                    await newAdmin.save();
                    return { status: 201, message: 'Admin Successfully created' };
                }
                return { status: 409, message: 'EmailId Already exist' };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.changePassword = async (userId, oldPassword, newPassword) => {
            try {
                const user = await user_model_1.userModel.findById({ _id: userId });
                console.log(user);
                console.log("in Repo layer og employee");
                if (!user) {
                    return { status: 404, message: "User not Found" };
                }
                const isMatched = await bcrypt_1.default.compare(oldPassword, user.password);
                if (!isMatched) {
                    return { status: 401, message: "Old password not valid" };
                }
                const hashedPassword = await bcrypt_1.default.hash(newPassword, 10);
                const updatedPassword = await user_model_1.userModel.findByIdAndUpdate(userId, { password: hashedPassword }, { new: true });
                return {
                    status: 200,
                    message: "successfully changed",
                    data: updatedPassword,
                };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.updateShift = async (shiftRequestId, shiftStatus, shiftTime, shiftName) => {
            try {
                const shiftRequest = await shiftRequest_model_1.shiftRequestModel.findById({ _id: shiftRequestId });
                if (shiftRequest) {
                    const updatedShiftRequest = await shiftRequest_model_1.shiftRequestModel.updateOne({ _id: shiftRequestId }, { $set: { status: shiftStatus } });
                    console.log("updatedShiftRequest", updatedShiftRequest);
                    console.log("shiftStatus", shiftStatus);
                    console.log("shiftTime", shiftTime);
                    console.log("shiftName", shiftName);
                    if (shiftStatus === 'Approved') {
                        const userId = shiftRequest.empId;
                        const updatedEmp = await user_model_1.userModel.findOne({ _id: userId });
                        let shift;
                        if (updatedEmp) {
                            shift = await shift_model_1.Shift.findOne({ shiftName });
                            console.log("shift", shift);
                            if (shift) {
                                console.log("inside if block");
                                // Update the employee's shiftId
                                const updatedUser = await user_model_1.userModel.updateOne({ _id: userId }, { $set: { shiftId: shift._id } });
                                console.log("updatedUser", updatedUser);
                            }
                        }
                        return { statusCode: 200, message: 'Successfully updated', data: shift };
                    }
                    return { statusCode: 200, message: 'Successfully updated' };
                }
                return { statusCode: 404, message: 'Shift Request Not Found' };
            }
            catch (error) {
                return { statusCode: 500, message: 'Internal Server Error' };
            }
        };
    }
    //TODO:Create user
    async createUser(data, req, password) {
        try {
            const { firstName, middleName, lastName, gender, dob, doj, status, mobileNumber, role, reportingManager, email, organizationId, departmentId, designationId, shiftId, } = data;
            //* Check user is exit or not
            const userExit = await user_model_1.userModel.find({ email });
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
            const empId = await (0, getNextEmployeeId_1.getNextEmployeeId)();
            const hashedPassword = await bcrypt_1.default.hash(password, 10);
            const newUser = new user_model_1.userModel({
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
                // reportingManager: reportingManager,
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
            if (role == 'Employee' || role == 'Jr-Hr') {
                const team = await team_model_1.teamModel.findOne({ reportingManager });
                await user_model_1.userModel.updateOne({ $set: { teamId: team === null || team === void 0 ? void 0 : team._id } }, { new: true });
            }
            return {
                status: 201,
                message: `${saveUser.role} created successfully`,
                data: saveUser,
                id: newUser._id
            };
        }
        catch (error) {
            console.log(error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Get all Reporting Manager
    async getAllReportingManager() {
        try {
            const result = await user_model_1.userModel.find({ role: "Reporting-Manager" }).select("firstName lastName email empId");
            if (!result || result.length === 0) {
                return { status: 404, message: "No Reporting Managers found" };
            }
            return { status: 200, data: result };
        }
        catch (error) {
            console.error(error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Create HR
    async createHr(email, password) {
        try {
            const existingHr = await user_model_1.userModel.findOne({ email });
            console.log(existingHr);
            if (existingHr) {
                return { status: 409, message: `User Already Exist with id ${email}` };
            }
            //*auto generate empid
            const empId = await (0, getNextEmployeeId_1.getNextEmployeeId)();
            const hashedPassword = await bcrypt_1.default.hash(password, 10);
            //   console.log(hashedPassword);
            const newHr = new user_model_1.userModel({
                empId,
                email,
                password: hashedPassword,
                role: "admin-hr"
            });
            console.log(newHr);
            const saveHr = await newHr.save();
            //   console.log(saveHr);
            return { status: 201, message: "HR created", data: saveHr };
        }
        catch (error) {
            console.log(error);
            return { status: 500, message: "Internal Server error" };
        }
    }
    // //TODO: Get all employee
    async getAllEmp() {
        try {
            const result = await user_model_1.userModel.find().populate({
                path: "designationId",
            });
            if (!result) {
                return { status: 404, message: "no data availabel" };
            }
            return { status: 200, message: "data fetch successfully", data: result };
        }
        catch (error) {
            return { status: 500, message: "Internal Server error" };
        }
    }
    //TODO: get by id
    async getEmpById(empId) {
        try {
            console.log(empId + "hiiiiii");
            const result = await user_model_1.userModel.find({ empId: empId }).populate({
                path: "designationId",
            });
            console.log(result);
            if (!result) {
                return { status: 404, message: "no data availabel" };
            }
            return { status: 200, message: "data fetch successfully", data: result };
        }
        catch (error) {
            return { status: 500, message: "Internal Server error" };
        }
    }
    //TODO: Emp delete by id
    async empDeleteById(empId) {
        try {
            const result = await user_model_1.userModel.findOneAndDelete({ empId: empId });
            if (!result) {
                return { status: 404, message: "Employee not found" };
            }
            return { status: 200, message: "Employee delete successfully" };
        }
        catch (error) {
            return { status: 500, message: "Internal Server error" };
        }
    }
    //TODO: Update employee
    async updateEmployee(empId, req) {
        try {
            // Find user by empId
            const user = await user_model_1.userModel.findOne({ empId });
            if (!user) {
                return { status: 404, message: "User not found" };
            }
            //* Update user fields
            const userUpdateFields = {};
            if (req.body.firstName)
                userUpdateFields.firstName = req.body.firstName;
            if (req.body.middleName)
                userUpdateFields.middleName = req.body.middleName;
            if (req.body.lastName)
                userUpdateFields.lastName = req.body.lastName;
            if (req.body.gender)
                userUpdateFields.gender = req.body.gender;
            if (req.body.dob)
                userUpdateFields.dob = req.body.dob;
            if (req.body.doj)
                userUpdateFields.doj = req.body.doj;
            if (req.body.status)
                userUpdateFields.status = req.body.status;
            if (req.body.mobileNumber)
                userUpdateFields.mobileNumber = req.body.mobileNumber;
            if (req.body.organizationId)
                userUpdateFields.organizationId = req.body.organizationId;
            if (req.body.departmentId)
                userUpdateFields.departmentId = req.body.departmentId;
            if (req.body.designationId)
                userUpdateFields.designationId = req.body.designationId;
            if (req.body.shiftId)
                userUpdateFields.shiftId = req.body.shiftId;
            //* Update documentation if documentationId is present
            if (user.documentId) {
                await this.documentationRepo.updateDocument(user.documentId, req);
            }
            //* Update address if addressId is present
            if (user.addressId) {
                await this.addressRepo.updateAddress(user.addressId, req.body);
            }
            //* Update user
            const updatedUser = await user_model_1.userModel.findByIdAndUpdate(user._id, userUpdateFields, {
                new: true,
                runValidators: true,
            })
                .populate("documentId")
                .populate("addressId")
                .populate("designationId")
                .populate("departmentId")
                .populate("organizationId")
                .populate("shiftId");
            return { status: 200, message: "User updated successfully", data: updatedUser };
        }
        catch (error) {
            console.log(error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
};
exports.UserRepo = UserRepo;
exports.UserRepo = UserRepo = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.DocumentationRepo)),
    __param(1, (0, inversify_1.inject)(type_inversify_1.TYPES.AddressRepo)),
    __param(2, (0, inversify_1.inject)(type_inversify_1.TYPES.LeaveController)),
    __metadata("design:paramtypes", [documentation_repo_1.DocumentationRepo,
        address_repo_1.AddressRepo,
        leave_controller_1.LeaveController])
], UserRepo);
