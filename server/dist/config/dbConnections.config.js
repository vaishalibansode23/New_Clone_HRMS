"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectToDatabase = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const mongoose_1 = __importDefault(require("mongoose"));
const connectToDatabase = async () => {
    try {
        await mongoose_1.default.connect(process.env.MONGO_URI);
        //await registerUser();
        console.log("database connection successful");
    }
    catch (error) {
        console.log("error in database connection", error);
    }
};
exports.connectToDatabase = connectToDatabase;
