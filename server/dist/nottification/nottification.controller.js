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
exports.NottificationController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const nottification_service_1 = require("./nottification.service");
const auth_middleware_1 = require("../middleware/auth.middleware");
const roleWiseAuthrization_middleware_1 = require("../middleware/roleWiseAuthrization.middleware");
let NottificationController = class NottificationController {
    constructor(notificationService) {
        this.notificationService = notificationService;
    }
    //todo:Get Recent Nottification
    async recentNotification(req, res) {
        const userId = req.user._id;
        try {
            const notifications = await this.notificationService.recentNotification(userId);
            console.log(notifications.data);
            res.status(notifications.statusCode).json({ message: notifications.message, data: notifications.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get All Notification
    async allNotification(req, res) {
        const userId = req.user._id;
        try {
            const notifications = await this.notificationService.allNotification(userId);
            console.log(notifications.data);
            res.status(notifications.statusCode).json({ message: notifications.message, data: notifications.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Remove Notification By Id
    async deleteNotificationById(req, res) {
        try {
            const userId = req.user._id;
            const notificationId = req.params.id;
            const deletedNotification = await this.notificationService.deleteNotificationById(userId, notificationId);
            console.log(deletedNotification.message);
            console.log(deletedNotification.data);
            res.status(deletedNotification.status).json({ message: deletedNotification.message, data: deletedNotification.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Remove All Notifications
    async deleteAllNotification(req, res) {
        try {
            const userId = req.user._id;
            const notifications = await this.notificationService.deleteAllNotification(userId);
            console.log(notifications.message, "notification");
            res.status(notifications.status).json({ message: notifications.message, data: notifications.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Marke As Read 
    async doMarkAsRead(req, res) {
        try {
            const userId = req.user._id;
            const notifications = await this.notificationService.doMarkAsRead(userId);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
};
exports.NottificationController = NottificationController;
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getrecent', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin', 'Admin-Hr', 'Reporting-Manager', 'TL', 'Jr-Hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], NottificationController.prototype, "recentNotification", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin', 'Admin-Hr', 'Reporting-Manager', 'TL', 'Jr-Hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], NottificationController.prototype, "allNotification", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/:id', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin', 'Admin-Hr', 'Reporting-Manager', 'TL', 'Jr-Hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], NottificationController.prototype, "deleteNotificationById", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/deleteall', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin', 'Admin-Hr', 'Reporting-Manager', 'TL', 'Jr-Hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], NottificationController.prototype, "deleteAllNotification", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/mark-as-read', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin', 'Admin-Hr', 'Reporting-Manager', 'TL', 'Jr-Hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], NottificationController.prototype, "doMarkAsRead", null);
exports.NottificationController = NottificationController = __decorate([
    (0, inversify_express_utils_1.controller)('/api/notification'),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.NotificationService)),
    __metadata("design:paramtypes", [nottification_service_1.NotificationService])
], NottificationController);
