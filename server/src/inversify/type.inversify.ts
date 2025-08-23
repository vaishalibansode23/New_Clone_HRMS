import { TeamRepo } from "../team/team.repo";
import { TeamController } from "../team/team.controller";

export const TYPES = {
    

    AuthController:Symbol.for('AuthController'),
    AuthService:Symbol.for('AuthService'),
    AuthRepo:Symbol.for('AuthRepo'),

    hrController:Symbol.for('hrController'),
    hrService:Symbol.for('hrService'),
    hrRepo:Symbol.for('hrRepo'),

    DeptController:Symbol.for('DeptController'),
    DeptService:Symbol.for('DeptService'),
    DeptRepo:Symbol.for('DeptRepo') ,
        
        
    RoleController:Symbol.for('RoleController'),
    RoleService:Symbol.for('RoleService'),
    RoleRepo:Symbol.for('RoleRepo'),
     
    ShiftController:Symbol.for('ShiftController'),
    ShiftService:Symbol.for('ShiftService'),
    ShiftRepo:Symbol.for('ShiftRepo') , 
    
    UserController: Symbol.for("UserController"),
    UserService: Symbol.for("UserService"),
    UserRepo: Symbol.for("UserRepo"),

    OrganizationController:Symbol.for('OrganizationController'),
    OrganizationService:Symbol.for('OrganizationService'),
    OrganizationRepo:Symbol.for('OrganizationRepo'),

    DocumentationController:Symbol.for('DocumentationController'),
    DocumentationService:Symbol.for('DocumentationService'),
    DocumentationRepo:Symbol.for('DocumentationRepo'),

    AddressController:Symbol.for('AddressController'),
    AddressService:Symbol.for('AddressService'),
    AddressRepo:Symbol.for('AddressRepo'),

    // TeamController:Symbol.for('TeamController'),
    // TeamService:Symbol.for('TeamService'),
    // TeamRepo:Symbol.for('TeamRepo'),

    AttendanceController:Symbol.for('AttendanceController'),
    AttendanceService:Symbol.for('AttendanceService'),
    AttendanceRepo:Symbol.for('AttendanceRepo'),
    
    CalendarController:Symbol.for('CalendarController'),
    CalendarService:Symbol.for('CalendarService'),
    CalendarRepo:Symbol.for('CalendarRepo'),
    
    AssetController:Symbol.for('AssetController'),
    AssetService:Symbol.for('AssetService'),
    AssetRepo:Symbol.for('AssetRepo'),
    TeamController: Symbol.for("TeamController"),
    TeamService: Symbol.for("TeamService"),
    TeamRepo: Symbol.for("TeamRepo"),

    LeaveController:Symbol.for("LeaveController"),
    LeaveService:Symbol.for("LeaveService"),
    LeaveRepo:Symbol.for("LeaveRepo"),

    NotificationController:Symbol.for("NotificationController"),
    NotificationService:Symbol.for("NotificationService")

}