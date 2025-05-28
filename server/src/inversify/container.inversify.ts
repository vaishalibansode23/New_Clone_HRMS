import { Container } from "inversify";
import { AdminController } from "../admin/admin.controller";
import { AdminService } from "../admin/admin.service";
import { AdminRepo } from "../admin/admin.repo";
import {TYPES} from "../inversify/type.inversify"

const container = new Container();

container.bind<AdminController>(TYPES.AdminController).to(AdminController);
container.bind<AdminService>(TYPES.AdminService).to(AdminService);
container.bind<AdminRepo>(TYPES.AdminRepo).to(AdminRepo);

export { container };