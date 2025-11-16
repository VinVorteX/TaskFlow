import mongoose, { Document, Schema } from 'mongoose';

export interface ILog extends Document {
  message: string;
  stack?: string;
  route: string;
  method: string;
  timestamp: Date;
}

const logSchema = new Schema<ILog>({
  message: {
    type: String,
    required: true
  },
  stack: {
    type: String
  },
  route: {
    type: String,
    required: true
  },
  method: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

export const Log = mongoose.model<ILog>('Log', logSchema);