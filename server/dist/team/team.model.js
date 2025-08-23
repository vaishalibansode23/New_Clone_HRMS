"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.teamModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const teamSchema = new mongoose_1.default.Schema({
    teamName: {
        type: String,
        required: true,
        unique: true
    },
    admin: {
        type: String,
        required: true
    },
    teamLead: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    reportingManager: [{
            type: mongoose_1.default.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }],
    members: [{
            type: mongoose_1.default.Schema.Types.ObjectId,
            ref: "User"
        }]
});
exports.teamModel = mongoose_1.default.model("Team", teamSchema);
