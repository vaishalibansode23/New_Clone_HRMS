"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNextEmployeeId = void 0;
const counter_model_1 = require("../counter/counter.model");
const getNextEmployeeId = async () => {
    const counter = await counter_model_1.Counter.findOneAndUpdate({ id: "employeeId" }, { $inc: { seq: 1 } }, { new: true, upsert: true } // Creates if not exists
    );
    const formattedId = `EMP${String(counter.seq).padStart(4, "0")}`;
    return formattedId;
};
exports.getNextEmployeeId = getNextEmployeeId;
