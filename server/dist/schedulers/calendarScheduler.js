"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const calendar_service_1 = require("../calendar/calendar.service");
const calendar_repo_1 = require("../calendar/calendar.repo"); // Adjust path if needed
const node_cron_1 = __importDefault(require("node-cron"));
const index_1 = require("../index"); // or however you export your app
const io = index_1.app === null || index_1.app === void 0 ? void 0 : index_1.app.get("io");
const calendarRepo = new calendar_repo_1.CalendarRepo();
const calendarService = new calendar_service_1.CalendarService(calendarRepo);
node_cron_1.default.schedule('0 9 * * *', async () => {
    await calendarService.sendBirthdayNotifications(io);
    await calendarService.sendJobAnniversaryNotification(io);
});
