import { Container } from "inversify";
import { AdminController } from "../admin/admin.controller";
import { AdminService } from "../admin/admin.service";
import { AdminRepo } from "../admin/admin.repo";
import {TYPES} from "../inversify/type.inversify"
import { HrController } from "../hr/hr.controller";
import { HrService } from "../hr/hr.service";
import { HrRepo } from '../hr/hr.repo';
import { DeptController } from "../department/departmet.controller";
import { DeptService } from "../department/department.service";
import { DeptRepo } from "../department/department.repo";
import { RoleController } from "../role/role.controller";
import { RoleService } from "../role/role.service";
import { RoleRepo } from "../role/role.repo";
import { ShiftController } from "../shift/shift.controller";
import { ShiftService } from "../shift/shift.service";
import { ShiftRepo } from "../shift/shift.repo";
import { AuthController } from "../auth/auth.controller";
import { AuthService } from "../auth/auth.service";
import { AuthRepo } from "../auth/auth.repo";

const container = new Container();

container.bind<AdminController>(TYPES.AdminController).to(AdminController);
container.bind<AdminService>(TYPES.AdminService).to(AdminService);
container.bind<AdminRepo>(TYPES.AdminRepo).to(AdminRepo);

container.bind<AuthController>(TYPES.AuthController).to(AuthController);
container.bind<AuthService>(TYPES.AuthService).to(AuthService);
container.bind<AuthRepo>(TYPES.AuthRepo).to(AuthRepo);

container.bind<HrController>(TYPES.hrController).to(HrController);
container.bind<HrService>(TYPES.hrService).to(HrService);
container.bind<HrRepo>(TYPES.hrRepo).to(HrRepo);

container.bind<DeptController>(TYPES.DeptController).to(DeptController);
container.bind<DeptService>(TYPES.DeptService).to(DeptService);
container.bind<DeptRepo>(TYPES.DeptRepo).to(DeptRepo);

container.bind<RoleController>(TYPES.RoleController).to(RoleController);
container.bind<RoleService>(TYPES.RoleService).to(RoleService);
container.bind<RoleRepo>(TYPES.RoleRepo).to(RoleRepo);

container.bind<ShiftController>(TYPES.ShiftController).to(ShiftController);
container.bind<ShiftService>(TYPES.ShiftService).to(ShiftService);
container.bind<ShiftRepo>(TYPES.ShiftRepo).to(ShiftRepo);

export { container };