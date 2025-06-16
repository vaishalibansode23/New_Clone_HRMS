import mongoose from "mongoose";

const holidaySchema = new mongoose.Schema({
  name: String,
  date: Date,
  type: { type: String, default: 'Festival' }
});

export const Holiday= mongoose.model('Holiday', holidaySchema);