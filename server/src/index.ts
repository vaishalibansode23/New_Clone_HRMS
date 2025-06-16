import express from "express";
import dotenv from "dotenv";
dotenv.config();

import { connectToDatabase } from "./config/dbConnections.config";
import { InversifyExpressServer } from "inversify-express-utils";
import { container } from "./inversify/container.inversify";

import cors from "cors";
import cookieParser from "cookie-parser";
import { createServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import { adminSockets } from "./config/adminSockets";
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swagger';
import { registerSocketHandlers } from "./sockets/socketHandler";
import path from "path";


const PORT = process.env.PORT || 1400;

const startServer = async () => {
  try {
    await connectToDatabase();

    const inversifyServer = new InversifyExpressServer(container);

    inversifyServer.setConfig((appInstance) => {
      appInstance.use(cors());
      appInstance.use(express.json());
      appInstance.use(cookieParser());
      appInstance.set("view engine", "ejs");
      appInstance.set("views", path.join(__dirname, "views"));
      appInstance.use(express.urlencoded({ extended: true }));
      appInstance.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    });
    let app;
    try {
      app = inversifyServer.build();
    } catch (error) {
      console.error("Error while building server:", error);
      return;
    }
     //TODO : WEBSOCKET
    const httpServer = createServer(app);
    const io = new SocketIOServer(httpServer, {
       cors: {
    origin: "*", // or "http://localhost:5500" or your ngrok domain
    methods: ["GET", "POST"]
  }
    });

    app.set("io", io);
    app.set("adminSockets", adminSockets);
    
  await registerSocketHandlers(io);
    httpServer.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Server failed to start:", error);
  }
};

startServer();
