"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentationRepo = void 0;
const inversify_1 = require("inversify");
const documentation_model_1 = require("./documentation.model");
let DocumentationRepo = class DocumentationRepo {
    //TODO: Save document
    async saveDocument(req) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r;
        try {
            const files = req.files;
            const body = req.body;
            const docData = {
                adharCard: ((_b = (_a = files === null || files === void 0 ? void 0 : files.adharCard) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.path) || "",
                panCard: ((_d = (_c = files === null || files === void 0 ? void 0 : files.panCard) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.path) || "",
                bankBook: ((_f = (_e = files === null || files === void 0 ? void 0 : files.bankBook) === null || _e === void 0 ? void 0 : _e[0]) === null || _f === void 0 ? void 0 : _f.path) || "",
                bankAccNo: body.bankAccNo,
                bankIfscNo: body.bankIfscNo,
                xStandardMarksheet: ((_h = (_g = files === null || files === void 0 ? void 0 : files.xStandardMarksheet) === null || _g === void 0 ? void 0 : _g[0]) === null || _h === void 0 ? void 0 : _h.path) || "",
                xiiStandardMarksheet: ((_k = (_j = files === null || files === void 0 ? void 0 : files.xiiStandardMarksheet) === null || _j === void 0 ? void 0 : _j[0]) === null || _k === void 0 ? void 0 : _k.path) || "",
                degree: ((_m = (_l = files === null || files === void 0 ? void 0 : files.degree) === null || _l === void 0 ? void 0 : _l[0]) === null || _m === void 0 ? void 0 : _m.path) || "",
                experinceLetter: ((_p = (_o = files === null || files === void 0 ? void 0 : files.experinceLetter) === null || _o === void 0 ? void 0 : _o[0]) === null || _p === void 0 ? void 0 : _p.path) || "",
                photo: ((_r = (_q = files === null || files === void 0 ? void 0 : files.photo) === null || _q === void 0 ? void 0 : _q[0]) === null || _r === void 0 ? void 0 : _r.path) || ""
            };
            const doc = new documentation_model_1.Documentation(docData);
            return await doc.save();
        }
        catch (error) {
            throw error;
        }
    }
    //TODO: Update document
    async updateDocument(id, req) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        try {
            const files = req.files;
            const body = req.body;
            const updateData = {};
            if ((_a = files === null || files === void 0 ? void 0 : files.adharCard) === null || _a === void 0 ? void 0 : _a[0])
                updateData.adharCard = files.adharCard[0].path;
            if ((_b = files === null || files === void 0 ? void 0 : files.panCard) === null || _b === void 0 ? void 0 : _b[0])
                updateData.panCard = files.panCard[0].path;
            if ((_c = files === null || files === void 0 ? void 0 : files.bankBook) === null || _c === void 0 ? void 0 : _c[0])
                updateData.bankBook = files.bankBook[0].path;
            if ((_d = files === null || files === void 0 ? void 0 : files.xStandardMarksheet) === null || _d === void 0 ? void 0 : _d[0])
                updateData.xStandardMarksheet = files.xStandardMarksheet[0].path;
            if ((_e = files === null || files === void 0 ? void 0 : files.xiiStandardMarksheet) === null || _e === void 0 ? void 0 : _e[0])
                updateData.xiiStandardMarksheet = files.xiiStandardMarksheet[0].path;
            if ((_f = files === null || files === void 0 ? void 0 : files.degree) === null || _f === void 0 ? void 0 : _f[0])
                updateData.degree = files.degree[0].path;
            if ((_g = files === null || files === void 0 ? void 0 : files.experinceLetter) === null || _g === void 0 ? void 0 : _g[0])
                updateData.experinceLetter = files.experinceLetter[0].path;
            if ((_h = files === null || files === void 0 ? void 0 : files.photo) === null || _h === void 0 ? void 0 : _h[0])
                updateData.photo = files.photo[0].path;
            if (body.bankAccNo)
                updateData.bankAccNo = body.bankAccNo;
            if (body.bankIfscNo)
                updateData.bankIfscNo = body.bankIfscNo;
            const updatedDoc = await documentation_model_1.Documentation.findByIdAndUpdate(id, updateData, {
                new: true,
                runValidators: true,
            });
            return updatedDoc;
        }
        catch (error) {
            throw error;
        }
    }
};
exports.DocumentationRepo = DocumentationRepo;
exports.DocumentationRepo = DocumentationRepo = __decorate([
    (0, inversify_1.injectable)()
], DocumentationRepo);
