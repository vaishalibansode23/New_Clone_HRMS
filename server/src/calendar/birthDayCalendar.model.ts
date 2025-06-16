import mongoose from "mongoose";

const birthdaySchema = new mongoose.Schema({
  empId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  name: String,
  birthDate: Date
});

export const Birthday = mongoose.model('Birthday', birthdaySchema);
