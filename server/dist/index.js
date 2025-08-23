"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const dbConnections_config_1 = require("./config/dbConnections.config");
const inversify_express_utils_1 = require("inversify-express-utils");
const container_inversify_1 = require("./inversify/container.inversify");
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const adminSockets_1 = require("./config/adminSockets");
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_1 = __importDefault(require("./swagger"));
const socketHandler_1 = require("./sockets/socketHandler");
const path_1 = __importDefault(require("path"));
const PORT = process.env.PORT || 1400;
const startServer = async () => {
    try {
        await (0, dbConnections_config_1.connectToDatabase)();
        const inversifyServer = new inversify_express_utils_1.InversifyExpressServer(container_inversify_1.container);
        inversifyServer.setConfig((appInstance) => {
            appInstance.use((0, cors_1.default)());
            appInstance.use(express_1.default.json());
            appInstance.use((0, cookie_parser_1.default)());
            appInstance.set("view engine", "ejs");
            appInstance.set("views", path_1.default.join(__dirname, "views"));
            appInstance.use(express_1.default.urlencoded({ extended: true }));
            appInstance.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.default));
        });
        let app;
        try {
            app = inversifyServer.build();
        }
        catch (error) {
            console.error("Error while building server:", error);
            return;
        }
        //TODO : WEBSOCKET
        const httpServer = (0, http_1.createServer)(app);
        const io = new socket_io_1.Server(httpServer, {
            cors: {
                origin: "*", // or "http://localhost:5500" or your ngrok domain
                methods: ["GET", "POST"]
            }
        });
        app.set("io", io);
        app.set("adminSockets", adminSockets_1.adminSockets);
        await (0, socketHandler_1.registerSocketHandlers)(io);
        httpServer.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    catch (error) {
        console.log("Server failed to start:", error);
    }
};
startServer();
