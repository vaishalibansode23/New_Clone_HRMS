import mongoose from "mongoose";

interface IDocumentation{
    adharCard: string;
    panCard: string;
    bankBook: string;
    bankAccNo: string;
    bankIfscNo: string;
    xStandardMarksheet: string;
    xiiStandardMarksheet: string;
    degree: string;
    experinceLetter: string;
    photo: string;
}


const documentationSchema = new mongoose.Schema<IDocumentation>({
    adharCard: {
        type: String,
        required: true
    },
    panCard: {
        type: String,
        required: true,
    },
    bankBook: {
        type: String,
        required: true
    },
    bankAccNo: {
        type: String,
        required: true
    },
    bankIfscNo: {
        type: String,
        required: true
    },
    xStandardMarksheet: {
        type: String,
        required: true
    },
    xiiStandardMarksheet: {
        type: String,
        required: true
    },
    degree: {
        type: String,
        required: true
    },
    experinceLetter: {
        type: String
    },
    photo: {
        type: String,
        required: true
    }
})

export const Documentation = mongoose.model<IDocumentation>('Documentation', documentationSchema);