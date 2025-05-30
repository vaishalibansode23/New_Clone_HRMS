
export const TYPES = {
    AdminController: Symbol.for("AdminController"),
    AdminService: Symbol.for("AdminService"),
    AdminRepo: Symbol.for("AdminRepo"),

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
    ShiftRepo:Symbol.for('ShiftRepo')    
}