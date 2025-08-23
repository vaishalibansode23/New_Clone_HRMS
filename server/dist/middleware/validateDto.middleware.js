"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const validateDto = (validateDto) => async (req, res, next) => {
    const rowData = (0, class_transformer_1.plainToInstance)(validateDto, req.body);
    const errors = await (0, class_validator_1.validate)(rowData);
    if (errors.length > 0) {
        return res.status(400).json({ message: 'Validation Failed', errors });
    }
    console.log("in middleware");
    req.body = rowData;
    next();
};
exports.validateDto = validateDto;
