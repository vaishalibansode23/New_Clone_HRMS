import { injectable } from "inversify";
import { Address } from "./address.model";

@injectable()
export class AddressRepo {

    //TODO: Save address
    async saveAddress(data: any) {
        try {
            const address = new Address({
                currentAddress: data.currentAddress,
                permanentAddress: data.permanentAddress
            });
            return await address.save();
        } catch (error) {
            throw error;
        }
    }

}