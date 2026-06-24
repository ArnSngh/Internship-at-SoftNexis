const multer = require('multer');
const path   = require('path');
const fs     = require('fs');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Task 4: Local disk storage configuration
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `product-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

// Only allow image files
const fileFilter = (_req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif|webp/;
  const mimeOk  = allowed.test(file.mimetype);
  const extOk   = allowed.test(path.extname(file.originalname).toLowerCase());

  if (mimeOk && extOk) return cb(null, true);
  cb(new Error('Only image files (jpeg, jpg, png, gif, webp) are allowed'));
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter,
});

module.exports = upload;

/*
  ──────────────────────────────────────────────────────────────────────────────
  CLOUDINARY OPTION (Task 4 - Production)
  ──────────────────────────────────────────────────────────────────────────────
  To switch to Cloudinary:
    npm install cloudinary multer-storage-cloudinary

  Then replace the storage block above with:

    const cloudinary = require('cloudinary').v2;
    const { CloudinaryStorage } = require('multer-storage-cloudinary');

    cloudinary.config({
      cloud_name: process.env.CLOUD_NAME,
      api_key:    process.env.CLOUD_API_KEY,
      api_secret: process.env.CLOUD_API_SECRET,
    });

    const storage = new CloudinaryStorage({
      cloudinary,
      params: { folder: 'mern-products', allowed_formats: ['jpg', 'png', 'webp'] },
    });
  ──────────────────────────────────────────────────────────────────────────────
*/
