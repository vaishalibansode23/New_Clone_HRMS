import { injectable } from "inversify";
import { Address } from "./address.model";

function parseDotNotation(obj: any) {
  const result: any = {};
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
    if (key.includes('.')) {
      const parts = key.split('.');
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

            const {currentAddress, permanentAddress} = parsedData;
            
          //  console.log(currentAddress);
            
            
            const address = new Address({
                currentAddress: currentAddress,
                permanentAddress: permanentAddress
            });
            return await address.save();
        } catch (error) {
            throw error;
        }
    }

}