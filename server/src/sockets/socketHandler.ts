import { Server } from "socket.io";
import { adminSockets } from "../config/adminSockets";
import { Notification } from "./notification.model"; 

export async function registerSocketHandlers(io: Server) {
  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on("register-user", async (userId: string) => {
  console.log(`Registering user ${userId} with socket ${socket.id}`);
  adminSockets.set(userId, socket.id);

  const notifications = await Notification.find({ recipient: userId, isRead: false });
  console.log(`Unread notifications for ${userId}: ${notifications.length}`);
  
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
