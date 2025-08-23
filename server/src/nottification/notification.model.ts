
import { Schema, model, Document } from "mongoose";
import mongoose from 'mongoose';

export interface INotification extends Document {
  recipient: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

const notificationSchema = new mongoose.Schema<INotification>({
  recipient: { 
    type: String, 
    required: true 
},
  message: { 
    type: String, 
    required: true 
},
  isRead: { 
    type: Boolean, 
    default: false 
},
  createdAt: { 
    type: Date, 
    default: Date.now 
},
});

export const Notification = mongoose.model<INotification>("Notification", notificationSchema);
