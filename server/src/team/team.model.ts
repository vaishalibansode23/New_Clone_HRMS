import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
    name: {
        type: String
    }
})

export const temaModel = mongoose.model("Team", teamSchema);