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
exports.AdminController = void 0;
const inversify_express_utils_1 = require("inversify-express-utils");
const admin_service_1 = require("./admin.service");
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
let AdminController = class AdminController {
    constructor(adminService) {
        this.adminService = adminService;
    }
    /**
     * @swagger
     * tags:
     *   name: Admin
     *   description: Admin management
     */
    /**
     * @swagger
     * /api/admin/signup:
     *   post:
     *     summary: Register a new admin
     *     tags: [Admin]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - name
     *               - email
     *               - password
     *             properties:
     *               name:
     *                 type: string
     *                 example: John Doe
     *               email:
     *                 type: string
     *                 example: john.doe@example.com
     *               password:
     *                 type: string
     *                 example: securePassword123
     *     responses:
     *       201:
     *         description: Successfully Submit
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 message:
     *                   type: string
     *                 data:
     *                   type: object
     *       409:
     *         description: User already exists
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 message:
     *                   type: string
     *       500:
     *         description: Internal Server Error
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 message:
     *                   type: string
     */
    async signup(req, res) {
        try {
            const { name, email, password } = req.body;
            const result = await this.adminService.signUp(name, email, password);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            res.status(500).json({ error: error });
        }
    }
    /**
     * @swagger
     * /api/admin/login:
     *   post:
     *     summary: Admin login
     *     tags: [Admin]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - email
     *               - password
     *             properties:
     *               email:
     *                 type: string
     *                 example: john.doe@example.com
     *               password:
     *                 type: string
     *                 example: securePassword123
     *     responses:
     *       200:
     *         description: Login Successful
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 message:
     *                   type: string
     *                 token:
     *                   type: string
     *       401:
     *         description: Incorrect password
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 message:
     *                   type: string
     *       404:
     *         description: User Not Found
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 message:
     *                   type: string
     *       500:
     *         description: Internal Server Error
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 message:
     *                   type: string
     */
    async login(req, res) {
        try {
            const { email, password } = req.body;
            console.log(email, password);
            const user = await this.adminService.login(email, password);
            const jwtToken = `${user.token}`;
            res.cookie("token", jwtToken, {
                httpOnly: true,
                secure: false,
                maxAge: 24 * 60 * 60 * 1000,
            });
            //  console.log(jwtToken);
            return res
                .status(user.status)
                .json({ message: user.message, token: user.token });
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Controller for HR creation
    async hrCreate(req, res) {
        try {
            const { email } = req.body;
            const result = await this.adminService.createHr(email);
            // console.log(result);
            return res
                .status(result.status)
                .json({ message: result.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, inversify_express_utils_1.httpPost)("/signup"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "signup", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/login"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "login", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/hrcreation"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "hrCreate", null);
exports.AdminController = AdminController = __decorate([
    (0, inversify_express_utils_1.controller)("/api/admin"),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.AdminService)),
    __metadata("design:paramtypes", [admin_service_1.AdminService])
], AdminController);
