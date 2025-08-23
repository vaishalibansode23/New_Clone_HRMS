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
exports.LeaveService = void 0;
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const leave_repo_1 = require("./leave.repo");
const leave_model_1 = require("./leave.model");
let LeaveService = class LeaveService {
    constructor(leaveRepo) {
        this.leaveRepo = leaveRepo;
        this.getAllPendingLeaves = async (query) => {
            return await this.leaveRepo.getAllPendingLeaves(query);
        };
        this.getApprovedLeavesByEmployee = async (query, userId) => {
            return await this.leaveRepo.getApprovedLeavesByEmployee(query, userId);
        };
        this.getAllApprovedLeave = async (query) => {
            return await this.leaveRepo.getAllApprovedLeave(query);
        };
        this.updateLeaveStatus = async (leaveStatus, leaveId) => {
            var _a, _b, _c, _d, _e, _f;
            try {
                const updatedLeave = await this.leaveRepo.updateLeaveStatus(leaveStatus, leaveId);
                let currentMonthBalanceLeave = (_b = (_a = updatedLeave.data) === null || _a === void 0 ? void 0 : _a.currentMonthBalanceLeave) !== null && _b !== void 0 ? _b : 0;
                console.log((_c = updatedLeave.data) === null || _c === void 0 ? void 0 : _c.leaveStatus, ",,,,,,");
                if (((_d = updatedLeave.data) === null || _d === void 0 ? void 0 : _d.leaveStatus) === "Approved") {
                    console.log("currentMonthBalanceLeave", currentMonthBalanceLeave);
                    if (currentMonthBalanceLeave > 0) {
                        console.log("inside if block");
                        if (updatedLeave.data.total >= currentMonthBalanceLeave) {
                            currentMonthBalanceLeave = 0;
                        }
                        else {
                            console.log("inside else block inner");
                            currentMonthBalanceLeave =
                                currentMonthBalanceLeave - updatedLeave.data.total;
                        }
                    }
                    else {
                        return {
                            status: updatedLeave.status,
                            message: updatedLeave.message,
                            leaveStatus: (_e = updatedLeave.data) === null || _e === void 0 ? void 0 : _e.leaveStatus,
                        };
                    }
                    console.log("currentMonthBalanceLeave", currentMonthBalanceLeave);
                    const updatedData = await leave_model_1.leaveModel.findByIdAndUpdate({ _id: updatedLeave.data._id }, {
                        currentMonthBalanceLeave: currentMonthBalanceLeave,
                        leaveStatus: updatedLeave.data.leaveStatus,
                    }, {
                        new: true,
                        runValidators: true,
                    });
                    console.log(updatedData);
                }
                return {
                    status: updatedLeave.status,
                    message: updatedLeave.message,
                    leaveStatus: (_f = updatedLeave.data) === null || _f === void 0 ? void 0 : _f.leaveStatus,
                };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        //TODO:New Logic for Balance Leave
        // TODO: Apply For Leave
        this.applyForLeave = async (userId, empId, empName, leaveType, day, fromDate, toDate, reason) => {
            try {
                const now = new Date();
                const currentMonthNumber = now.getMonth() + 1; // e.g., August=8
                const lastMonthNumber = currentMonthNumber - 1; // July=7
                const defaultMonthlyEntitlement = 1.5;
                // Step 1: Calculate reserved leaves upto last month
                const reservedLeavesUptoLastMonth = lastMonthNumber * defaultMonthlyEntitlement;
                console.log("reservedLeavesUptoLastMonth", reservedLeavesUptoLastMonth);
                // Step 2: Find total approved leaves from Jan 1 to end of last month
                const startOfYear = new Date(now.getFullYear(), 0, 1); // Jan 1
                const endOfLastMonth = new Date(now.getFullYear(), lastMonthNumber, 0); // last day of last month
                const approvedLeavesUptoLastMonth = await leave_model_1.leaveModel.find({
                    empId,
                    leaveStatus: "Approved",
                    $or: [
                        { fromDate: { $gte: startOfYear, $lte: endOfLastMonth } },
                        { toDate: { $gte: startOfYear, $lte: endOfLastMonth } },
                    ],
                });
                const totalApprovedLeavesUptoLastMonth = approvedLeavesUptoLastMonth.length;
                console.log("totalApprovedLeavesUptoLastMonth", totalApprovedLeavesUptoLastMonth);
                let currentMonthBalanceLeave = 0;
                // Step 3: Check if employee has already used all reserved leaves upto last month
                if (totalApprovedLeavesUptoLastMonth >= reservedLeavesUptoLastMonth) {
                    console.log("inside if block");
                    // Already used all → only check current month
                    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                    const approvedLeavesThisMonth = await leave_model_1.leaveModel.find({
                        empId,
                        leaveStatus: "Approved",
                        $or: [
                            { fromDate: { $gte: startOfCurrentMonth, $lte: now } },
                            { toDate: { $gte: startOfCurrentMonth, $lte: now } },
                        ],
                    });
                    const usedThisMonth = approvedLeavesThisMonth.length;
                    console.log("usedThisMonth", usedThisMonth);
                    if (usedThisMonth >= defaultMonthlyEntitlement) {
                        currentMonthBalanceLeave = 0;
                    }
                    else {
                        currentMonthBalanceLeave = defaultMonthlyEntitlement - usedThisMonth;
                    }
                }
                else {
                    console.log("inside else block");
                    // There is carry forward leave
                    const lastMonthBalanceLeave = reservedLeavesUptoLastMonth - totalApprovedLeavesUptoLastMonth;
                    currentMonthBalanceLeave =
                        lastMonthBalanceLeave + defaultMonthlyEntitlement;
                    console.log("currentMonthBalanceLeave", currentMonthBalanceLeave);
                    // Find approved leaves in current month
                    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                    const approvedLeavesThisMonth = await leave_model_1.leaveModel.find({
                        empId,
                        leaveStatus: "Approved",
                        $or: [
                            { fromDate: { $gte: startOfCurrentMonth, $lte: now } },
                            { toDate: { $gte: startOfCurrentMonth, $lte: now } },
                        ],
                    });
                    let totalNoOfUsedLeavesThismonth;
                    for (const n of approvedLeavesThisMonth) {
                        totalNoOfUsedLeavesThismonth = n.total;
                        console.log("approvedLeavesThisMonth", n);
                    }
                    console.log("usedThisMonth", totalNoOfUsedLeavesThismonth);
                    // Adjust balance
                    if (totalNoOfUsedLeavesThismonth) {
                        if (totalNoOfUsedLeavesThismonth >= currentMonthBalanceLeave) {
                            currentMonthBalanceLeave = 0;
                        }
                        else {
                            currentMonthBalanceLeave -= totalNoOfUsedLeavesThismonth;
                            console.log("currentMonthBalanceLeave", currentMonthBalanceLeave);
                        }
                    }
                }
                const totalDays = Math.ceil((new Date(toDate).getTime() - new Date(fromDate).getTime()) /
                    (1000 * 60 * 60 * 24)) + 1;
                // Step 6: Call repo to save leave
                return await this.leaveRepo.applyForLeave(userId, empId, empName, leaveType, day, fromDate, toDate, reason, currentMonthBalanceLeave, 
                //balanceLeaves,
                totalDays);
            }
            catch (error) {
                console.error(error); // optional: log the error
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.getBalanceLeavesOfEachEmployee = async () => {
            return await this.leaveRepo.getBalanceLeavesOfEachEmployee();
        };
    }
};
exports.LeaveService = LeaveService;
exports.LeaveService = LeaveService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.LeaveRepo)),
    __metadata("design:paramtypes", [leave_repo_1.LeaveRepo])
], LeaveService);
