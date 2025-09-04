"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaveRepo = void 0;
const inversify_1 = require("inversify");
const leave_model_1 = require("./leave.model");
const pagination_utils_1 = require("../utils/pagination.utils");
const mongoose_1 = __importDefault(require("mongoose"));
const moment_1 = __importDefault(require("moment"));
let LeaveRepo = class LeaveRepo {
    constructor() {
        this.getAllPendingLeaves = async (query) => {
            try {
                const paginatedData = await (0, pagination_utils_1.queryBuilder)(leave_model_1.leaveModel, query, {
                    searchFields: ["leaveType"],
                    filters: { leaveStatus: "Pending" },
                    //sort: query.sort as string,
                    // allowedSortFields: ["location", "organizationName"],
                    defaultSort: "date",
                    page: Number(query.page),
                    limit: Number(query.limit),
                });
                return {
                    status: 200,
                    data: paginatedData.data,
                    meta: paginatedData.meta,
                };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.getApprovedLeavesByEmployee = async (query, userId) => {
            try {
                const paginatedData = await (0, pagination_utils_1.queryBuilder)(leave_model_1.leaveModel, query, {
                    searchFields: ["leaveType"],
                    filters: Object.assign(Object.assign(Object.assign({ leaveStatus: "Approved", userId: new mongoose_1.default.Types.ObjectId(userId) }, (query.timePeriod === "daily" && {
                        fromDate: {
                            $gte: new Date(new Date().setHours(0, 0, 0, 0)),
                            $lte: new Date(new Date().setHours(23, 59, 59, 999)),
                        },
                    })), (query.timePeriod === "weekly" && {
                        fromDate: {
                            $gte: new Date(new Date().setDate(new Date().getDate() - 7)),
                        },
                    })), (query.timePeriod === "monthly" && {
                        fromDate: {
                            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                        },
                    })),
                    allowedSortFields: [
                        "fromDate",
                        "toDate",
                        "createdAt",
                        "leaveType",
                        "empName",
                    ],
                    defaultSort: "-fromDate",
                });
                // Return only relevant fields
                const transformedData = paginatedData.data.map((leave) => ({
                    empName: leave.empName,
                    date: leave.date,
                    day: leave.day,
                    fromDate: leave.fromDate,
                    toDate: leave.toDate,
                    leaveType: leave.leaveType,
                    totalDays: leave.total,
                }));
                return {
                    status: 200,
                    data: transformedData,
                    meta: paginatedData.meta,
                };
            }
            catch (error) {
                console.error(error);
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.getAllApprovedLeave = async (query) => {
            try {
                const paginatedData = await (0, pagination_utils_1.queryBuilder)(leave_model_1.leaveModel, query, {
                    searchFields: ["empName", "leaveType", "reason"],
                    filters: Object.assign(Object.assign(Object.assign({ leaveStatus: "Approved" }, (query.timePeriod === "daily" && {
                        fromDate: {
                            $gte: new Date(new Date().setHours(0, 0, 0, 0)),
                            $lte: new Date(new Date().setHours(23, 59, 59, 999)),
                        },
                    })), (query.timePeriod === "weekly" && {
                        fromDate: {
                            $gte: new Date(new Date().setDate(new Date().getDate() - 7)),
                        },
                    })), (query.timePeriod === "monthly" && {
                        fromDate: {
                            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                        },
                    })),
                    allowedSortFields: [
                        "fromDate",
                        "toDate",
                        "createdAt",
                        "leaveType",
                        "empName",
                    ],
                    defaultSort: "-fromDate",
                });
                // Return only relevant fields
                const transformedData = paginatedData.data.map((leave) => ({
                    empName: leave.empName,
                    date: leave.date,
                    day: leave.day,
                    fromDate: leave.fromDate,
                    toDate: leave.toDate,
                    leaveType: leave.leaveType,
                    totalDays: leave.total,
                }));
                return {
                    status: 200,
                    data: transformedData,
                    meta: paginatedData.meta,
                };
            }
            catch (error) {
                console.error(error);
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.updateLeaveStatus = async (leaveStatus, leaveId) => {
            try {
                //console.log("data to update",leaveStatus,leaveId)
                const updatedLeave = await leave_model_1.leaveModel.findByIdAndUpdate({ _id: leaveId }, { leaveStatus }, { new: true });
                console.log(updatedLeave === null || updatedLeave === void 0 ? void 0 : updatedLeave.leaveStatus);
                // const update= await updatedLeave?.save()
                // console.log("after saving",update?.leaveStatus)
                return {
                    status: 200,
                    message: "Successfully Updated LeaveStatus",
                    data: updatedLeave,
                };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        //todo:Apply For Leave
        this.applyForLeave = async (userId, empId, empName, leaveType, day, fromDate, toDate, reason, currentMonthBalanceLeave /*, balanceLeaves:number */, totalDays, fromDayType = "Full", // NEW
        toDayType = "Full") => {
            try {
                console.log("currentMonthBalanceLeave", currentMonthBalanceLeave);
                const leave = new leave_model_1.leaveModel({
                    userId,
                    empId,
                    empName,
                    leaveType,
                    day,
                    fromDate,
                    toDate,
                    fromDayType,
                    toDayType,
                    total: totalDays,
                    reason,
                    date: Date.now(),
                    leaveStatus: "Pending",
                    currentMonthBalanceLeave,
                    // balanceLeaves
                });
                await leave.save();
                return { status: 201, message: "Successfully Applied For Leave" };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error", error };
            }
        };
        //TODO:Get Balance Leaves
        this.getBalanceLeavesOfEachEmployee = async () => {
            try {
                const now = (0, moment_1.default)();
                const janStart = (0, moment_1.default)().startOf("year").toDate();
                const lastMonthEnd = (0, moment_1.default)()
                    .subtract(1, "month")
                    .endOf("month")
                    .toDate();
                const currentMonthStart = (0, moment_1.default)().startOf("month").toDate();
                const currentMonthEnd = (0, moment_1.default)().endOf("month").toDate();
                const monthsPassed = (0, moment_1.default)().diff((0, moment_1.default)().startOf("year"), "months");
                const result = await leave_model_1.leaveModel.aggregate([
                    {
                        $group: {
                            _id: "$userId",
                            employeeName: { $first: "$empName" },
                            // Leaves taken from Jan to last month
                            totalLeaveTakenBeforeThisMonth: {
                                $sum: {
                                    $cond: [
                                        {
                                            $and: [
                                                { $gte: ["$date", janStart] },
                                                { $lte: ["$date", lastMonthEnd] },
                                                { $eq: ["$leaveStatus", "Approved"] },
                                            ],
                                        },
                                        "$total",
                                        0,
                                    ],
                                },
                            },
                            // Current month leave taken
                            currentMonthLeaveTaken: {
                                $sum: {
                                    $cond: [
                                        {
                                            $and: [
                                                { $gte: ["$date", currentMonthStart] },
                                                { $lte: ["$date", currentMonthEnd] },
                                                { $eq: ["$leaveStatus", "Approved"] },
                                            ],
                                        },
                                        "$total",
                                        0,
                                    ],
                                },
                            },
                        },
                    },
                    {
                        $addFields: {
                            lastMonthBalanceLeave: {
                                $cond: [
                                    {
                                        $lt: [
                                            {
                                                $subtract: [
                                                    { $multiply: [monthsPassed, 1.5] },
                                                    "$totalLeaveTakenBeforeThisMonth",
                                                ],
                                            },
                                            0,
                                        ],
                                    },
                                    0,
                                    {
                                        $subtract: [
                                            { $multiply: [monthsPassed, 1.5] },
                                            "$totalLeaveTakenBeforeThisMonth",
                                        ],
                                    },
                                ],
                            },
                            currentMonthBalanceLeave: {
                                $cond: [
                                    {
                                        $lt: [
                                            {
                                                $subtract: [
                                                    {
                                                        $add: [
                                                            1.5,
                                                            {
                                                                $subtract: [
                                                                    { $multiply: [monthsPassed, 1.5] },
                                                                    "$totalLeaveTakenBeforeThisMonth",
                                                                ],
                                                            },
                                                        ],
                                                    },
                                                    "$currentMonthLeaveTaken",
                                                ],
                                            },
                                            0,
                                        ],
                                    },
                                    0,
                                    {
                                        $subtract: [
                                            {
                                                $add: [
                                                    1.5,
                                                    {
                                                        $subtract: [
                                                            { $multiply: [monthsPassed, 1.5] },
                                                            "$totalLeaveTakenBeforeThisMonth",
                                                        ],
                                                    },
                                                ],
                                            },
                                            "$currentMonthLeaveTaken",
                                        ],
                                    },
                                ],
                            },
                        },
                    },
                    {
                        $project: {
                            _id: 0,
                            employeeName: 1,
                            lastMonthBalanceLeave: 1,
                            currentMonthBalanceLeave: 1,
                        },
                    },
                ]);
                return result;
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
    }
};
exports.LeaveRepo = LeaveRepo;
exports.LeaveRepo = LeaveRepo = __decorate([
    (0, inversify_1.injectable)()
], LeaveRepo);
