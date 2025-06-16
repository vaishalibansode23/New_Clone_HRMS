
import { Container } from "inversify";
import {TYPES} from "../inversify/type.inversify"
import { DeptController } from "../department/departmet.controller";
import { DeptService } from "../department/department.service";
import { DeptRepo } from "../department/department.repo";
import { RoleController } from "../designation/designation.controller";
import { RoleService } from "../designation/designation.service";
import { RoleRepo } from "../designation/designation.repo";
import { ShiftController } from "../shift/shift.controller";
import { ShiftService } from "../shift/shift.service";
import { ShiftRepo } from "../shift/shift.repo";
import { AuthController } from "../auth/auth.controller";
import { AuthService } from "../auth/auth.service";
import { AuthRepo } from "../auth/auth.repo";
import { UserController } from "../users/user.controller";
import { UserService } from "../users/user.service";
import { UserRepo } from "../users/user.repo";
import { OrganizationService } from '../orgnization/organization.service';
import { OrganizationRepo } from '../orgnization/organization.repo';
import { DocumentationController } from '../documentation/documentation.controller';
import { DocumentationService } from '../documentation/documentation.service';
import { DocumentationRepo } from '../documentation/documentation.repo';
import { AddressController } from '../address/address.controller';
import { AddressRepo } from '../address/address.repo';
import { AddressService } from '../address/address.service';
import { OrganizationController } from "../orgnization/organization.controller";
import { AttendanceController } from "../attendance/attendance.controller";
import { AttendanceService } from "../attendance/attendance.service";
import { AttendanceRepo } from "../attendance/attendance.repo";
import { CalendarController } from "../calendar/calendar.controller";
import { CalendarService } from "../calendar/calendar.service";
import { CalendarRepo } from "../calendar/calendar.repo";
import { AssetController } from "../asset/asset.controller";
import { AssetRepo } from "../asset/asset.repo";
import { AssetService } from "../asset/asset.service";
import { TeamController } from "../team/team.controller";
import { TeamService } from "../team/team.service";
import { TeamRepo } from "../team/team.repo";
import { LeaveController } from "../leave/leave.controller";
import { LeaveService } from "../leave/leave.service";
import { LeaveRepo } from "../leave/leave.repo";
// import { LeaveRepo } from "../leave/leave.repo";
// import { LeaveController } from "../leave/leave.controller";
// import { LeaveService } from "../leave/leave.service";

const container = new Container();

//*Authentication
container.bind<AuthController>(TYPES.AuthController).to(AuthController);
container.bind<AuthService>(TYPES.AuthService).to(AuthService);
container.bind<AuthRepo>(TYPES.AuthRepo).to(AuthRepo);

//*Department
container.bind<DeptController>(TYPES.DeptController).to(DeptController);
container.bind<DeptService>(TYPES.DeptService).to(DeptService);
container.bind<DeptRepo>(TYPES.DeptRepo).to(DeptRepo);

//*Designation
container.bind<RoleController>(TYPES.RoleController).to(RoleController);
container.bind<RoleService>(TYPES.RoleService).to(RoleService);
container.bind<RoleRepo>(TYPES.RoleRepo).to(RoleRepo);

//*Shift
container.bind<ShiftController>(TYPES.ShiftController).to(ShiftController);
container.bind<ShiftService>(TYPES.ShiftService).to(ShiftService);
container.bind<ShiftRepo>(TYPES.ShiftRepo).to(ShiftRepo);

//*Employee
container.bind<UserController>(TYPES.UserController).to(UserController);
container.bind<UserService>(TYPES.UserService).to(UserService);
container.bind<UserRepo>(TYPES.UserRepo).to(UserRepo);

//*Organization
container.bind<OrganizationController>(TYPES.OrganizationController).to(OrganizationController);
container.bind<OrganizationService>(TYPES.OrganizationService).to(OrganizationService);
container.bind<OrganizationRepo>(TYPES.OrganizationRepo).to(OrganizationRepo)

//*Documentation
container.bind<DocumentationController>(TYPES.DocumentationController).to(DocumentationController);
container.bind<DocumentationService>(TYPES.DocumentationService).to(DocumentationService);
container.bind<DocumentationRepo>(TYPES.DocumentationRepo).to(DocumentationRepo)

//*Address
container.bind<AddressController>(TYPES.AddressController).to(AddressController);
container.bind<AddressService>(TYPES.AddressService).to(AddressService);
container.bind<AddressRepo>(TYPES.AddressRepo).to(AddressRepo)

//*Attendance
container.bind<AttendanceController>(TYPES.AttendanceController).to(AttendanceController);
container.bind<AttendanceService>(TYPES.AttendanceService).to(AttendanceService);
container.bind<AttendanceRepo>(TYPES.AttendanceRepo).to(AttendanceRepo)

//*Calendar
container.bind<CalendarController>(TYPES.CalendarController).to(CalendarController);
container.bind<CalendarService>(TYPES.CalendarService).to(CalendarService);
container.bind<CalendarRepo>(TYPES.CalendarRepo).to(CalendarRepo)

//*Asset
container.bind<AssetController>(TYPES.AssetController).to(AssetController);
container.bind<AssetService>(TYPES.AssetService).to(AssetService);
container.bind<AssetRepo>(TYPES.AssetRepo).to(AssetRepo)

//*Team
container.bind<TeamController>(TYPES.TeamController).to(TeamController);
container.bind<TeamService>(TYPES.TeamService).to(TeamService);
container.bind<TeamRepo>(TYPES.TeamRepo).to(TeamRepo);

//*Leave
container.bind<LeaveController>(TYPES.LeaveController).to(LeaveController);
container.bind<LeaveService>(TYPES.LeaveService).to(LeaveService);
container.bind<LeaveRepo>(TYPES.LeaveRepo).to(LeaveRepo);

export { container };