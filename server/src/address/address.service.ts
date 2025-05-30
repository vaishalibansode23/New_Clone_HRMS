import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { AddressRepo } from "./address.repo";

@injectable()
export class AddressService {

    constructor(@inject(TYPES.AddressRepo) private addressRepo: AddressRepo) {}

}