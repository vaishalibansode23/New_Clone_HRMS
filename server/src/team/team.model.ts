import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
    name: {
        type: String
    },
    leadId: {
        type: {type: mongoose.Schema.Types.ObjectId, ref: "User"}
    },
    member: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  ]
})

export const temaModel = mongoose.model("Team", teamSchema);