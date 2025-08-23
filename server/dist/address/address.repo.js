"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressRepo = void 0;
const inversify_1 = require("inversify");
const address_model_1 = require("./address.model");
function parseDotNotation(obj) {
    const result = {};
    for (const key in obj) {
        if (!Object.prototype.hasOwnProperty.call(obj, key))
            continue;
        if (key.includes(".")) {
            const parts = key.split(".");
            let current = result;
            for (let i = 0; i < parts.length - 1; i++) {
                if (!current[parts[i]])
                    current[parts[i]] = {};
                current = current[parts[i]];
            }
            current[parts[parts.length - 1]] = obj[key];
        }
        else {
            result[key] = obj[key];
        }
    }
    return result;
}
let AddressRepo = class AddressRepo {
    //TODO: Save address
    async saveAddress(data) {
        try {
            const parsedData = parseDotNotation(data);
            const { currentAddress, permanentAddress } = parsedData;
            //  console.log(currentAddress);
            const address = new address_model_1.Address({
                currentAddress: currentAddress,
                permanentAddress: permanentAddress,
            });
            return await address.save();
        }
        catch (error) {
            throw error;
        }
    }
    //TODO: Update address
    async updateAddress(addressId, data) {
        var _a, _b, _c, _d;
        try {
            const parsedData = parseDotNotation(data);
            // Fetch existing address
            const existingAddress = await address_model_1.Address.findById(addressId);
            if (!existingAddress)
                throw new Error("Address not found");
            // Convert subdocuments to plain objects before merging
            const currentAddress = Object.assign(Object.assign({}, (((_b = (_a = existingAddress.currentAddress) === null || _a === void 0 ? void 0 : _a.toObject) === null || _b === void 0 ? void 0 : _b.call(_a)) || {})), (parsedData.currentAddress || {}));
            const permanentAddress = Object.assign(Object.assign({}, (((_d = (_c = existingAddress.permanentAddress) === null || _c === void 0 ? void 0 : _c.toObject) === null || _d === void 0 ? void 0 : _d.call(_c)) || {})), (parsedData.permanentAddress || {}));
            const updateData = {
                currentAddress,
                permanentAddress
            };
            console.log(updateData);
            const updatedAddress = await address_model_1.Address.findByIdAndUpdate(addressId, updateData, {
                new: true,
                runValidators: true,
            });
            return updatedAddress;
        }
        catch (error) {
            throw error;
        }
    }
};
exports.AddressRepo = AddressRepo;
exports.AddressRepo = AddressRepo = __decorate([
    (0, inversify_1.injectable)()
], AddressRepo);
