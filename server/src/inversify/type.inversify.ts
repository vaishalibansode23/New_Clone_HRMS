export const TYPES = {
    AdminController: Symbol.for("AdminController"),
    AdminService: Symbol.for("AdminService"),
    AdminRepo: Symbol.for("AdminRepo"),


    hrController:Symbol.for('hrController'),
    hrService:Symbol.for('hrService'),
    hrRepo:Symbol.for('hrRepo'),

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

}