import { injectable } from "inversify";
import { Address } from "./address.model";

function parseDotNotation(obj: any) {
  const result: any = {};
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
    if (key.includes(".")) {
      const parts = key.split(".");
      let current = result;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!current[parts[i]]) current[parts[i]] = {};
        current = current[parts[i]];
      }
      current[parts[parts.length - 1]] = obj[key];
    } else {
      result[key] = obj[key];
    }
  }
  return result;
}
@injectable()
export class AddressRepo {
  //TODO: Save address
  async saveAddress(data: any) {
    try {
      const parsedData = parseDotNotation(data);

      const { currentAddress, permanentAddress } = parsedData;

      //  console.log(currentAddress);

      const address = new Address({
        currentAddress: currentAddress,
        permanentAddress: permanentAddress,
      });
      return await address.save();
    } catch (error) {
      throw error;
    }
  }

  //TODO: Update address
  async updateAddress(addressId: any, data: any) {
  try {
    const parsedData = parseDotNotation(data);

    // Fetch existing address
    const existingAddress = await Address.findById(addressId);
    if (!existingAddress) throw new Error("Address not found");

    // Convert subdocuments to plain objects before merging
    const currentAddress = {
      ...((existingAddress.currentAddress as any)?.toObject?.() || {}),
      ...(parsedData.currentAddress || {})
    };

    const permanentAddress = {
      ...((existingAddress.permanentAddress as any)?.toObject?.() || {}),
      ...(parsedData.permanentAddress || {})
    };

    const updateData: any = {
      currentAddress,
      permanentAddress
    };

    console.log(updateData);

    const updatedAddress = await Address.findByIdAndUpdate(
      addressId,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    return updatedAddress;
  } catch (error) {
    throw error;
  }
}
}
