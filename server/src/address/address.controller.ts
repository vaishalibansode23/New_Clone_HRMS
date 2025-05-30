import { inject } from "inversify";
import { controller } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { AddressService } from "./address.service";

@controller("/api/address")
export class AddressController {

    constructor(@inject(TYPES.AddressService) private addressService: AddressService) {}
    

}