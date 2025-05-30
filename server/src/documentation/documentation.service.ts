import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { DocumentationRepo } from "./documentation.repo";

@injectable()
export class DocumentationService{

    constructor(@inject(TYPES.DocumentationRepo) private documentationRepo: DocumentationRepo){}

}