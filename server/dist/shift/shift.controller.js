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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiftController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const shift_service_1 = require("./shift.service");
const auth_middleware_1 = require("../middleware/auth.middleware");
const roleWiseAuthrization_middleware_1 = require("../middleware/roleWiseAuthrization.middleware");
const validateDto_middleware_1 = require("../middleware/validateDto.middleware");
const shift_dto_1 = require("./shift.dto");
const user_model_1 = require("../users/user.model");
const notification_model_1 = require("../nottification/notification.model");
const shift_model_1 = require("./shift.model");
let ShiftController = class ShiftController {
    constructor(shiftService) {
        this.shiftService = shiftService;
    }
    //todo : Create Shift
    async createShift(req, res) {
        try {
            const { shiftName, fromTime, toTime } = req.body;
            const shift = await this.shiftService.createShift(shiftName, fromTime, toTime);
            console.log(shift.message);
            console.log(shift.data);
            console.log(shift.error);
            res.status(shift.code).json({ message: shift.message, data: shift.data, error: shift.error });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get All Shift
    async gelAllShift(req, res) {
        try {
            const shifts = await this.shiftService.gelAllShift(req.query);
            res.status(200).json({ message: 'Getting all records', data: shifts.data, meta: shifts.meta });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Shift By Id
    async getOneShift(req, res) {
        try {
            const { shiftId } = req.params;
            const shift = await this.shiftService.getOneShift(shiftId);
            res.status(shift.code).json({ data: shift.data, message: shift.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Update Shift
    async updateShift(req, res) {
        try {
            const { shiftId } = req.params;
            const { fromTime, toTime } = req.body;
            const updatedShift = await this.shiftService.updateShift(shiftId, fromTime, toTime);
            console.log(updatedShift.message);
            console.log(updatedShift.data);
            console.log(updatedShift.error);
            res.status(updatedShift.code).json({ message: updatedShift.message, data: updatedShift.data, error: updatedShift.error });
        }
        catch (error) {
            console.error("Update Shift Error:", error);
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Delete Shift
    async deleteShift(req, res) {
        try {
            const { shiftId } = req.params;
            const deletedShift = await this.shiftService.deleteShift(shiftId);
            console.log(deletedShift.message);
            console.log(deletedShift.data);
            res.status(deletedShift.code).json({ message: deletedShift.message, data: deletedShift.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Shift Request
    async doShiftRequest(req, res) {
        try {
            console.log("Inside controller layer");
            const userId = req.user._id;
            const { empId, deptName, empName, oldShift, newShift, description } = req.body;
            console.log("Request body", req.body);
            const changedShift = await this.shiftService.doShiftRequest(empId, deptName, empName, oldShift, newShift, description);
            const oldShiftName = await shift_model_1.Shift.findById({ _id: oldShift });
            const newShiftName = await shift_model_1.Shift.findById({ _id: newShift });
            // Get socket and adminSocket map
            const io = req.app.get("io");
            const adminSockets = req.app.get("adminSockets");
            // Fetch the employee to get their reporting manager and name
            const employee = await user_model_1.userModel
                .findById(userId)
                .select("firstName reportingManager");
            if (!employee) {
                return res.status(404).json({ message: "Employee not found" });
            }
            const message = `${employee.firstName} has applied for change shift from ${oldShiftName === null || oldShiftName === void 0 ? void 0 : oldShiftName.shiftName} to ${newShiftName === null || newShiftName === void 0 ? void 0 : newShiftName.shiftName}.`;
            // ------------------------
            // Notify All Admins (role: 'admin')
            // ------------------------
            const admins = await user_model_1.userModel.find({ role: "Admin" }).select("_id");
            for (const admin of admins) {
                const adminId = admin._id.toString();
                const adminSocketId = adminSockets.get(adminId);
                if (adminSocketId) {
                    io.to(adminSocketId).emit("leave-applied", { message });
                    console.log(message, "admin get nottification");
                }
                else {
                    await notification_model_1.Notification.create({
                        recipient: adminId,
                        name: employee.firstName,
                        message,
                        createdAt: new Date(),
                    });
                }
            }
            // ------------------------
            // Notify All AdminHrs (role: 'Admin-Hr')
            // ------------------------
            const adminHrs = await user_model_1.userModel
                .find({ role: "Admin-Hr" })
                .select("_id");
            for (const adminHr of adminHrs) {
                const adminHrId = adminHr._id.toString();
                const adminHrSocketId = adminSockets.get(adminHrId);
                if (adminHrSocketId) {
                    io.to(adminHrSocketId).emit("leave-applied", { message });
                    console.log(message, "admin get nottification");
                }
                else {
                    await notification_model_1.Notification.create({
                        recipient: adminHrId,
                        name: employee.firstName,
                        message,
                        createdAt: new Date(),
                    });
                }
            }
            res.status(changedShift.statusCode).json({ message: changedShift.message, data: changedShift.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
};
exports.ShiftController = ShiftController;
__decorate([
    (0, inversify_express_utils_1.httpPost)('/create', (0, validateDto_middleware_1.validateDto)(shift_dto_1.ShiftDto), auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin', 'Admin-Hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ShiftController.prototype, "createShift", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ShiftController.prototype, "gelAllShift", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/:shiftId' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ShiftController.prototype, "getOneShift", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/update/:shiftId' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ShiftController.prototype, "updateShift", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/:shiftId' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ShiftController.prototype, "deleteShift", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)('/shiftrequest', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin-Hr', 'Jr-Hr', 'Employee', 'Reporting-Manager', 'TL')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ShiftController.prototype, "doShiftRequest", null);
exports.ShiftController = ShiftController = __decorate([
    (0, inversify_express_utils_1.controller)('/api/shift'),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.ShiftService)),
    __metadata("design:paramtypes", [shift_service_1.ShiftService])
], ShiftController);
