"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const inversify_1 = require("inversify");
const notification_model_1 = require("./notification.model");
let NotificationService = class NotificationService {
    constructor() {
        this.doMarkAsRead = async (userId) => {
            try {
                const nottification = await notification_model_1.Notification.updateMany({ recipient: userId, isRead: false }, { isRead: true }, { new: true });
                if (!nottification) {
                    return { status: 404, message: 'notifications not found' };
                }
                return { status: 200, message: 'success', data: nottification };
            }
            catch (error) {
                return { status: 500, message: 'Internal Server Error' };
            }
        };
        this.deleteAllNotification = async (userId) => {
            try {
                const notifications = await notification_model_1.Notification.deleteMany({ recipient: userId });
                if (!notifications) {
                    return { status: 404, message: 'notifications not found' };
                }
                return { status: 200, message: 'notifications deleted Successfully', data: notifications };
            }
            catch (error) {
                return { status: 500, message: 'Internal Server Error' };
            }
        };
        this.deleteNotificationById = async (userId, notificationId) => {
            try {
                const notification = await notification_model_1.Notification.findOneAndDelete({
                    _id: notificationId,
                    recipient: userId,
                });
                if (!notification) {
                    return { message: 'Notification not found or unauthorized', status: 404 };
                }
                return { message: 'Notification deleted', status: 200, data: notification };
            }
            catch (error) {
                return { status: 500, message: 'Internal Server Error' };
            }
        };
        this.allNotification = async (userId) => {
            try {
                const allNotifications = await notification_model_1.Notification.find({ recipient: userId })
                    .sort({ createdAt: -1 })
                    .select('message -_id');
                if (allNotifications) {
                    return { statusCode: 200, message: 'Success', data: allNotifications };
                }
                return { statusCode: 404, message: 'Notifications not found for this use' };
            }
            catch (error) {
                return { statusCode: 500, message: 'Internal Server Error' };
            }
        };
        this.recentNotification = async (userId) => {
            try {
                const recentNotifications = await notification_model_1.Notification.find({ recipient: userId })
                    .sort({ createdAt: -1 })
                    .limit(3)
                    .select('message -_id');
                if (recentNotifications) {
                    return { statusCode: 200, message: 'Success', data: recentNotifications };
                }
                return { statusCode: 404, message: 'Recent Notifications not found for this use' };
            }
            catch (error) {
                return { statusCode: 500, message: 'Internal Server Error' };
            }
        };
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = __decorate([
    (0, inversify_1.injectable)()
], NotificationService);
