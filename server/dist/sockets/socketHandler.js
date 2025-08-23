"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSocketHandlers = registerSocketHandlers;
const adminSockets_1 = require("../config/adminSockets");
const notification_model_1 = require("../nottification/notification.model");
const leave_model_1 = require("../leave/leave.model");
const user_model_1 = require("../users/user.model");
async function registerSocketHandlers(io) {
    io.on("connection", (socket) => {
        console.log(`Client connected: ${socket.id}`);
        socket.on("register-user", async (userId) => {
            console.log(`Registering user ${userId} with socket ${socket.id}`);
            adminSockets_1.adminSockets.set(userId, socket.id);
            try {
                // Get today's date
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const todaysLeaves = await leave_model_1.leaveModel.find({
                    leaveStatus: "Approved",
                    fromDate: { $lte: today },
                    toDate: { $gte: today },
                });
                const user = await user_model_1.userModel.findById(userId);
                const allowedRoles = ["Admin", "Admin-Hr", "Jr-Hr"];
                if ((user === null || user === void 0 ? void 0 : user.role) && allowedRoles.includes(user.role)) {
                    console.log("Total employees on leave today:", todaysLeaves.length);
                    for (const emp of todaysLeaves) {
                        const message = `${emp.empName} is on leave today`;
                        socket.emit("leave-applied", { message });
                    }
                }
            }
            catch (error) {
                console.error("Error during leave notification emission:", error);
                socket.emit("leave-applied", {
                    message: "Error loading leave notifications.",
                });
            }
            const notifications = await notification_model_1.Notification.find({
                recipient: userId,
                isRead: false,
            });
            console.log(`Unread notifications for ${userId}: ${notifications.length}`);
            for (const n of notifications) {
                socket.emit("leave-applied", { message: n.message });
                n.isRead = true;
                await n.save();
            }
        });
        socket.on("disconnect", () => {
            for (const [userId, id] of adminSockets_1.adminSockets.entries()) {
                if (id === socket.id) {
                    adminSockets_1.adminSockets.delete(userId);
                    console.log(`User ${userId} disconnected`);
                    break;
                }
            }
        });
    });
}
