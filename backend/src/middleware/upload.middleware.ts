import { RequestHandler } from 'express';
import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';

const ensureDir = (dir: string) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const storage = multer.diskStorage({
  destination: (req, _file, cb) => {
    // Fallback if req.body.image is not provided yet
    const folder = req.body?.image || 'general';

    const uploadPath = path.join(
      process.cwd(),
      'uploads',
      folder,
    );

    ensureDir(uploadPath);
    cb(null, uploadPath);
  },

  filename: (_req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const fileFilter: multer.Options['fileFilter'] = (_req, _file, cb) => {
  cb(null, true);
};

// Safely instantiate multer
const uploadInstance = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB
  },
});

export { uploadInstance as upload };
