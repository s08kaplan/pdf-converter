import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Request, Response } from 'express';
import sharp from 'sharp';
import PDFDocument from 'pdfkit';
import { Conversion } from '../model/conversion.model.js'; 


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const conversionController = {
  create: async (req: Request, res: Response): Promise<any> => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No image file provided.' });
      }

      const inputPath = req.file.path;
      const originalName = req.file.originalname;
      const outputFilename = `converted-${Date.now()}.pdf`;
      const outputPath = path.join(__dirname, '../../outputs/', outputFilename);

      // Ensure output directory exists
      const outputDir = path.dirname(outputPath);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const imageBuffer = await sharp(inputPath).jpeg({ quality: 90 }).toBuffer();
      const metadata = await sharp(inputPath).metadata();
      const width = metadata.width || 600;
      const height = metadata.height || 800;

      const doc = new PDFDocument({ size: [width, height], margin: 0 });
      const stream = fs.createWriteStream(outputPath);
      doc.pipe(stream);

      doc.image(imageBuffer, 0, 0, { width, height });
      doc.end();

      stream.on('finish', async () => {
        try {
          // 1. Save log to MongoDB
          await Conversion.create({ originalName, pdfName: outputFilename });

          // 2. Clean up raw upload
          if (fs.existsSync(inputPath)) {
            fs.unlinkSync(inputPath);
          }

          // 3. Send the file back to client for download
          return res.download(outputPath, `${path.parse(originalName).name}.pdf`, (err) => {
            if (err) console.error('Error sending file:', err);
          });
        } catch (dbError) {
          console.error('Post-conversion error:', dbError);
          if (!res.headersSent) {
            return res.status(500).json({ error: 'Internal server error.' });
          }
        }
      });
    } catch (error) {
      console.error('Conversion error:', error);
      if (!res.headersSent) {
        return res.status(500).json({ error: 'Internal server error during conversion.' });
      }
    }
  },
};
