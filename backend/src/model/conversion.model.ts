import { Schema, model, Document } from 'mongoose';

export interface IConversion extends Document { 
  originalName: string;
  pdfName: string;
}
const ConversionSchema = new Schema<IConversion>({ 
  originalName: { type: String, required: true }, 
  pdfName: { type: String, required: true }, 
},
  {
  timestamps:true,
  versionKey:false,
  });
export const Conversion = model<IConversion>('Conversion', ConversionSchema);