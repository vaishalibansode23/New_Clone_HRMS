"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Address = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const addressSubSchema = new mongoose_1.default.Schema({
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, required: true },
    country: { type: String, required: true },
}, { _id: false });
const addressSchema = new mongoose_1.default.Schema({
    currentAddress: {
        type: addressSubSchema,
        required: true
    },
    permanentAddress: {
        type: addressSubSchema,
        required: true
    }
});
exports.Address = mongoose_1.default.model('Address', addressSchema);
