import { injectable } from "inversify";
import { Documentation } from "./documentation.model";
import { Request } from "express";

@injectable()
export class DocumentationRepo{

    //TODO: Save document
    async saveDocument(req: Request) {
        try {
            const files = req.files as { [fieldname: string]: Express.Multer.File[] };
            const body = req.body;

            const docData = {
                adharCard: files?.adharCard?.[0]?.path || "",
                panCard: files?.panCard?.[0]?.path || "",
                bankBook: files?.bankBook?.[0]?.path || "",
                bankAccNo: body.bankAccNo,
                bankIfscNo: body.bankIfscNo,
                xStandardMarksheet: files?.xStandardMarksheet?.[0]?.path || "",
                xiiStandardMarksheet: files?.xiiStandardMarksheet?.[0]?.path || "",
                degree: files?.degree?.[0]?.path || "",
                experinceLetter: files?.experinceLetter?.[0]?.path || "",
                photo: files?.photo?.[0]?.path || ""
            };

            const doc = new Documentation(docData);
            return await doc.save();
        } catch (error) {
            throw error;
        }
 

    }
}