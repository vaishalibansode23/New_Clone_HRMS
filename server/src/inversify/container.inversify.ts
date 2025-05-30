import { OrganizationController } from './../orgnization/organization.controller';
import { Container } from "inversify";
import { AdminController } from "../admin/admin.controller";
import { AdminService } from "../admin/admin.service";
import { AdminRepo } from "../admin/admin.repo";
import {TYPES} from "../inversify/type.inversify"
import { UserController } from "../users/user.controller";
import { UserService } from "../users/user.service";
import { UserRepo } from "../users/user.repo";
import { HrController } from "../hr/hr.controller";
import { HrService } from "../hr/hr.service";
import { HrRepo } from "../hr/hr.repo";
import { OrganizationService } from '../orgnization/organization.service';
import { OrganizationRepo } from '../orgnization/organization.repo';
import { DocumentationController } from '../documentation/documentation.controller';
import { DocumentationService } from '../documentation/documentation.service';
import { DocumentationRepo } from '../documentation/documentation.repo';
import { AddressController } from '../address/address.controller';
import { AddressRepo } from '../address/address.repo';
import { AddressService } from '../address/address.service';

const container = new Container();

//*Admin
container.bind<AdminController>(TYPES.AdminController).to(AdminController);
container.bind<AdminService>(TYPES.AdminService).to(AdminService);
container.bind<AdminRepo>(TYPES.AdminRepo).to(AdminRepo);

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


export { container };