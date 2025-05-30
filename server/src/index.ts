import express from "express";
import dotenv from "dotenv";
dotenv.config();

import { connectToDatabase } from "./config/dbConnections.config";
import { InversifyExpressServer } from "inversify-express-utils";
import { container } from "./inversify/container.inversify";

import cors from "cors";
import cookieParser from "cookie-parser";
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swagger';
import './hr/hr.controller'

const PORT = process.env.PORT || 1400;

const startServer = async () => {
  try {
    await connectToDatabase();

    const inversifyServer = new InversifyExpressServer(container);

    inversifyServer.setConfig((appInstance) => {
      appInstance.use(cors());
      appInstance.use(express.json());
      appInstance.use(cookieParser());
      appInstance.use(express.urlencoded({ extended: true }));
      appInstance.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    });
    
    let app = inversifyServer.build();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Server failed to start:", error);
  }
};

startServer();
