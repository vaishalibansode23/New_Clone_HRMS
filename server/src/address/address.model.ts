import mongoose from "mongoose";

const addressSubSchema = new mongoose.Schema({
  street: { type: String, required: true },
  city:   { type: String, required: true },
  state:  { type: String, required: true },
  zip:    { type: String, required: true },
  country:{ type: String, required: true },
}, { _id: false });

const addressSchema = new mongoose.Schema({
  currentAddress: {
    type: addressSubSchema,
    required: true
  },
  permanentAddress: {
    type: addressSubSchema,
    required: true
  }
});

export const Address = mongoose.model('Address', addressSchema);
