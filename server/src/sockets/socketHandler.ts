import { Server } from "socket.io";
import { adminSockets } from "../config/adminSockets";
import { Notification } from "../nottification/notification.model";
import { leaveModel } from "../leave/leave.model";
import { userModel } from "../users/user.model";

export async function registerSocketHandlers(io: Server) {
  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on("register-user", async (userId: string) => {
      console.log(`Registering user ${userId} with socket ${socket.id}`);
      adminSockets.set(userId, socket.id);

      try {
        // Get today's date
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todaysLeaves = await leaveModel.find({
          leaveStatus: "Approved",
          fromDate: { $lte: today },
          toDate: { $gte: today },
        });
        const user = await userModel.findById(userId);
        const allowedRoles = ["Admin", "Admin-Hr", "Jr-Hr"];
        if (user?.role && allowedRoles.includes(user.role)) {
          console.log("Total employees on leave today:", todaysLeaves.length);
          for (const emp of todaysLeaves) {
            const message = `${emp.empName} is on leave today`;
            socket.emit("leave-applied", { message });
          }
        }
      } catch (error) {
        console.error("Error during leave notification emission:", error);
        socket.emit("leave-applied", {
          message: "Error loading leave notifications.",
        });
      }
      const notifications = await Notification.find({
        recipient: userId,
        isRead: false,
      });
      console.log(
        `Unread notifications for ${userId}: ${notifications.length}`
      );

      for (const n of notifications) {
        socket.emit("leave-applied", { message: n.message });
        n.isRead = true;
        await n.save();
      }
    });

    socket.on("disconnect", () => {
      for (const [userId, id] of adminSockets.entries()) {
        if (id === socket.id) {
          adminSockets.delete(userId);
          console.log(`User ${userId} disconnected`);
          break;
        }
      }
    });
  });
}
