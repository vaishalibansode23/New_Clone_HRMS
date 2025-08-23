"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.container = void 0;
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const departmet_controller_1 = require("../department/departmet.controller");
const department_service_1 = require("../department/department.service");
const department_repo_1 = require("../department/department.repo");
const designation_controller_1 = require("../designation/designation.controller");
const designation_service_1 = require("../designation/designation.service");
const designation_repo_1 = require("../designation/designation.repo");
const shift_controller_1 = require("../shift/shift.controller");
const shift_service_1 = require("../shift/shift.service");
const shift_repo_1 = require("../shift/shift.repo");
const auth_controller_1 = require("../auth/auth.controller");
const auth_service_1 = require("../auth/auth.service");
const auth_repo_1 = require("../auth/auth.repo");
const user_controller_1 = require("../users/user.controller");
const user_service_1 = require("../users/user.service");
const user_repo_1 = require("../users/user.repo");
const organization_service_1 = require("../orgnization/organization.service");
const organization_repo_1 = require("../orgnization/organization.repo");
const documentation_controller_1 = require("../documentation/documentation.controller");
const documentation_service_1 = require("../documentation/documentation.service");
const documentation_repo_1 = require("../documentation/documentation.repo");
const address_controller_1 = require("../address/address.controller");
const address_repo_1 = require("../address/address.repo");
const address_service_1 = require("../address/address.service");
const organization_controller_1 = require("../orgnization/organization.controller");
const attendance_controller_1 = require("../attendance/attendance.controller");
const attendance_service_1 = require("../attendance/attendance.service");
const attendance_repo_1 = require("../attendance/attendance.repo");
const calendar_controller_1 = require("../calendar/calendar.controller");
const calendar_service_1 = require("../calendar/calendar.service");
const calendar_repo_1 = require("../calendar/calendar.repo");
const asset_controller_1 = require("../asset/asset.controller");
const asset_repo_1 = require("../asset/asset.repo");
const asset_service_1 = require("../asset/asset.service");
const team_controller_1 = require("../team/team.controller");
const team_service_1 = require("../team/team.service");
const team_repo_1 = require("../team/team.repo");
const leave_controller_1 = require("../leave/leave.controller");
const leave_service_1 = require("../leave/leave.service");
const leave_repo_1 = require("../leave/leave.repo");
// import { LeaveRepo } from "../leave/leave.repo";
// import { LeaveController } from "../leave/leave.controller";
// import { LeaveService } from "../leave/leave.service";
const container = new inversify_1.Container();
exports.container = container;
//*Authentication
container.bind(type_inversify_1.TYPES.AuthController).to(auth_controller_1.AuthController);
container.bind(type_inversify_1.TYPES.AuthService).to(auth_service_1.AuthService);
container.bind(type_inversify_1.TYPES.AuthRepo).to(auth_repo_1.AuthRepo);
//*Department
container.bind(type_inversify_1.TYPES.DeptController).to(departmet_controller_1.DeptController);
container.bind(type_inversify_1.TYPES.DeptService).to(department_service_1.DeptService);
container.bind(type_inversify_1.TYPES.DeptRepo).to(department_repo_1.DeptRepo);
//*Designation
container.bind(type_inversify_1.TYPES.RoleController).to(designation_controller_1.RoleController);
container.bind(type_inversify_1.TYPES.RoleService).to(designation_service_1.RoleService);
container.bind(type_inversify_1.TYPES.RoleRepo).to(designation_repo_1.RoleRepo);
//*Shift
container.bind(type_inversify_1.TYPES.ShiftController).to(shift_controller_1.ShiftController);
container.bind(type_inversify_1.TYPES.ShiftService).to(shift_service_1.ShiftService);
container.bind(type_inversify_1.TYPES.ShiftRepo).to(shift_repo_1.ShiftRepo);
//*Employee
container.bind(type_inversify_1.TYPES.UserController).to(user_controller_1.UserController);
container.bind(type_inversify_1.TYPES.UserService).to(user_service_1.UserService);
container.bind(type_inversify_1.TYPES.UserRepo).to(user_repo_1.UserRepo);
//*Organization
container.bind(type_inversify_1.TYPES.OrganizationController).to(organization_controller_1.OrganizationController);
container.bind(type_inversify_1.TYPES.OrganizationService).to(organization_service_1.OrganizationService);
container.bind(type_inversify_1.TYPES.OrganizationRepo).to(organization_repo_1.OrganizationRepo);
//*Documentation
container.bind(type_inversify_1.TYPES.DocumentationController).to(documentation_controller_1.DocumentationController);
container.bind(type_inversify_1.TYPES.DocumentationService).to(documentation_service_1.DocumentationService);
container.bind(type_inversify_1.TYPES.DocumentationRepo).to(documentation_repo_1.DocumentationRepo);
//*Address
container.bind(type_inversify_1.TYPES.AddressController).to(address_controller_1.AddressController);
container.bind(type_inversify_1.TYPES.AddressService).to(address_service_1.AddressService);
container.bind(type_inversify_1.TYPES.AddressRepo).to(address_repo_1.AddressRepo);
//*Attendance
container.bind(type_inversify_1.TYPES.AttendanceController).to(attendance_controller_1.AttendanceController);
container.bind(type_inversify_1.TYPES.AttendanceService).to(attendance_service_1.AttendanceService);
container.bind(type_inversify_1.TYPES.AttendanceRepo).to(attendance_repo_1.AttendanceRepo);
//*Calendar
container.bind(type_inversify_1.TYPES.CalendarController).to(calendar_controller_1.CalendarController);
container.bind(type_inversify_1.TYPES.CalendarService).to(calendar_service_1.CalendarService);
container.bind(type_inversify_1.TYPES.CalendarRepo).to(calendar_repo_1.CalendarRepo);
//*Asset
container.bind(type_inversify_1.TYPES.AssetController).to(asset_controller_1.AssetController);
container.bind(type_inversify_1.TYPES.AssetService).to(asset_service_1.AssetService);
container.bind(type_inversify_1.TYPES.AssetRepo).to(asset_repo_1.AssetRepo);
//*Team
container.bind(type_inversify_1.TYPES.TeamController).to(team_controller_1.TeamController);
container.bind(type_inversify_1.TYPES.TeamService).to(team_service_1.TeamService);
container.bind(type_inversify_1.TYPES.TeamRepo).to(team_repo_1.TeamRepo);
//*Leave
container.bind(type_inversify_1.TYPES.LeaveController).to(leave_controller_1.LeaveController);
container.bind(type_inversify_1.TYPES.LeaveService).to(leave_service_1.LeaveService);
container.bind(type_inversify_1.TYPES.LeaveRepo).to(leave_repo_1.LeaveRepo);
