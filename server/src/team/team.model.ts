import mongoose from "mongoose";
export interface ITeam {
    teamName: string;
    admin:string
    teamLead: mongoose.Schema.Types.ObjectId;
    reportingManager: mongoose.Schema.Types.ObjectId[];
    members: mongoose.Schema.Types.ObjectId[];
}
const teamSchema = new mongoose.Schema<ITeam>({
    teamName: {
        type: String,
        required: true,
        unique: true
    },
    admin: {
        type: String,
        required: true
    },
    teamLead: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    reportingManager: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }],
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]
});

export const teamModel = mongoose.model("Team", teamSchema);