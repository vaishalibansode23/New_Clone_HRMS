import { DocumentationService } from './documentation.service';
import { inject } from "inversify";
import { controller } from "inversify-express-utils";
import { TYPES } from '../inversify/type.inversify';

@controller("/api/document")
export class DocumentationController{

    constructor(@inject(TYPES.DocumentationService) private documentationService: DocumentationService){}

}