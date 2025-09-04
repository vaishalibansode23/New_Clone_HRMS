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
        this.applyForLeave = async (userId, empId, empName, leaveType, day, fromDate, toDate, reason, fromDayType = "Full", toDayType = "Full") => {
            try {
                const now = new Date();
                const currentMonthNumber = now.getMonth() + 1;
                const lastMonthNumber = currentMonthNumber - 1;
                const defaultMonthlyEntitlement = 1.5;
                // Step 1: Reserved entitlement till last month
                const reservedLeavesUptoLastMonth = lastMonthNumber * defaultMonthlyEntitlement;
                console.log("reservedLeavesUptoLastMonth = ", reservedLeavesUptoLastMonth);
                // Step 2: Find total approved leaves (Jan 1 -> end of last month)
                const startOfYear = new Date(now.getFullYear(), 0, 1);
                const endOfLastMonth = new Date(now.getFullYear(), lastMonthNumber, 0); // last day prev month
                console.log("endOfLastMonth = ", endOfLastMonth);
                const approvedLeavesUptoLastMonth = await leave_model_1.leaveModel.find({
                    userId,
                    leaveStatus: "Approved",
                    // leave overlaps with Jan -> end of last month
                    fromDate: { $lte: endOfLastMonth },
                    toDate: { $gte: startOfYear },
                });
                const totalApprovedLeavesUptoLastMonth = approvedLeavesUptoLastMonth.reduce((sum, leave) => sum + (leave.total || 0), 0);
                console.log("totalApprovedLeavesUptoLastMonth = ", totalApprovedLeavesUptoLastMonth);
                let currentMonthBalanceLeave = 0;
                // Step 3: Calculate current month balance
                //   if (totalApprovedLeavesUptoLastMonth >= reservedLeavesUptoLastMonth) {
                //     console.log("inside if block");
                //     // Already used all reserved → only current month entitlement
                //     const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                //     const approvedLeavesThisMonth = await leaveModel.find({
                //       userId,
                //       leaveStatus: "Approved",
                //       fromDate: { $lte: now },
                //       toDate: { $gte: startOfCurrentMonth },
                //     });
                //     const usedThisMonth = approvedLeavesThisMonth.reduce(
                //       (sum, leave) => sum + (leave.total || 0),
                //       0
                //     );
                //     console.log("usedThisMonth = ",usedThisMonth);
                //     currentMonthBalanceLeave =
                //       usedThisMonth >= defaultMonthlyEntitlement
                //         ? 0
                //         : defaultMonthlyEntitlement - usedThisMonth;
                //   } else {
                //     console.log("inside else block");
                //     // Carry forward balance
                //     const lastMonthBalanceLeave =
                //       reservedLeavesUptoLastMonth - totalApprovedLeavesUptoLastMonth;
                //     currentMonthBalanceLeave = lastMonthBalanceLeave + defaultMonthlyEntitlement;
                //     // Subtract usage of current month
                //     const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                //     console.log("startOfCurrentMonth = ",startOfCurrentMonth);
                //     const approvedLeavesThisMonth = await leaveModel.find({
                //       userId,
                //       leaveStatus: "Approved",
                //       $or: [
                //   {
                //     // leave starts this month
                //     fromDate: { $gte: startOfCurrentMonth, $lte: now }
                //   },
                //   {
                //     // leave ends this month
                //     toDate: { $gte: startOfCurrentMonth, $lte: now }
                //   },
                //   {
                //     // leave spans entire month
                //     fromDate: { $lte: startOfCurrentMonth },
                //     toDate: { $gte: now }
                //   }
                // ]
                //       // fromDate: { $gte: startOfCurrentMonth },
                //       // toDate: { $lte: now },
                //     });
                //     console.log("approvedLeavesThisMonth = ",approvedLeavesThisMonth.length);
                //     for(const n of approvedLeavesThisMonth)
                //     {
                //         console.log("approvedLeavesThisMonth = ",n);
                //     }
                //     const usedThisMonth = approvedLeavesThisMonth.reduce(
                //       (sum, leave) => sum + (leave.total || 0),
                //       0
                //     );
                //     console.log("usedThisMonth = ",usedThisMonth);
                //     if (usedThisMonth >= currentMonthBalanceLeave) {
                //       currentMonthBalanceLeave = 0;
                //     } else {
                //       currentMonthBalanceLeave -= usedThisMonth;
                //       console.log("currentMonthBalanceLeave = ",currentMonthBalanceLeave);
                //     }
                //   }
                if (totalApprovedLeavesUptoLastMonth >= reservedLeavesUptoLastMonth) {
                    // Already used all reserved → only current month entitlement
                    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                    const endOfCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
                    // Fetch leaves that overlap with the current month
                    const approvedLeavesThisMonth = await leave_model_1.leaveModel.find({
                        userId,
                        leaveStatus: "Approved",
                        $or: [
                            {
                                fromDate: { $lte: endOfCurrentMonth },
                                toDate: { $gte: startOfCurrentMonth }
                            }
                        ]
                    });
                    const usedThisMonth = approvedLeavesThisMonth.reduce((sum, leave) => sum + (leave.total || 0), 0);
                    currentMonthBalanceLeave =
                        usedThisMonth >= defaultMonthlyEntitlement
                            ? 0
                            : defaultMonthlyEntitlement - usedThisMonth;
                }
                else {
                    // Carry forward balance
                    const lastMonthBalanceLeave = reservedLeavesUptoLastMonth - totalApprovedLeavesUptoLastMonth;
                    currentMonthBalanceLeave = lastMonthBalanceLeave + defaultMonthlyEntitlement;
                    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                    const endOfCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
                    // Fetch leaves that overlap with the current month
                    const approvedLeavesThisMonth = await leave_model_1.leaveModel.find({
                        userId,
                        leaveStatus: "Approved",
                        $or: [
                            {
                                fromDate: { $lte: endOfCurrentMonth },
                                toDate: { $gte: startOfCurrentMonth }
                            }
                        ]
                    });
                    const usedThisMonth = approvedLeavesThisMonth.reduce((sum, leave) => sum + (leave.total || 0), 0);
                    if (usedThisMonth >= currentMonthBalanceLeave) {
                        currentMonthBalanceLeave = 0;
                    }
                    else {
                        currentMonthBalanceLeave -= usedThisMonth;
                    }
                }
                // Step 4: Calculate total leave days applied now
                let totalDays = (new Date(toDate).getTime() - new Date(fromDate).getTime()) /
                    (1000 * 60 * 60 * 24) +
                    1;
                // Adjust for half-days
                if (fromDayType === "Half") {
                    totalDays -= 0.5;
                }
                if (toDayType === "Half") {
                    totalDays -= 0.5;
                }
                // If still "Half Day" type (single date leave), enforce 0.5
                if (leaveType === "Half Day") {
                    totalDays = 0.5;
                }
                // Step 5: Save leave request
                return await this.leaveRepo.applyForLeave(userId, empId, empName, leaveType, day, fromDate, toDate, reason, currentMonthBalanceLeave, totalDays, fromDayType, toDayType);
            }
            catch (error) {
                console.error(error);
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
