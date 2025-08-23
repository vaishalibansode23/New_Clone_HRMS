"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentationController = void 0;
const documentation_service_1 = require("./documentation.service");
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
let DocumentationController = class DocumentationController {
    constructor(documentationService) {
        this.documentationService = documentationService;
    }
};
exports.DocumentationController = DocumentationController;
exports.DocumentationController = DocumentationController = __decorate([
    (0, inversify_express_utils_1.controller)("/api/document"),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.DocumentationService)),
    __metadata("design:paramtypes", [documentation_service_1.DocumentationService])
], DocumentationController);
