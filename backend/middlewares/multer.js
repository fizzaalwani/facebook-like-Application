import multer from 'multer';
import path from 'path';

// Configure Multer for file storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Upload directory
  },
  filename: function (req, file, cb) {
    // Extract file extension
    const fileExtension = path.extname(file.originalname).toLowerCase();

   // Ensure valid file extension (image files only)
    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif'];
    if (!allowedExtensions.includes(fileExtension)) {
      return cb(new Error('Only image files are allowed'), false); 
    }

    // Create a unique filename using timestamp and original file name
    const uniqueFilename = Date.now() + "_" + file.originalname;
    cb(null, uniqueFilename);
  },
});

// File filter to restrict file types
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); // Accept the file
  } else {
    cb(new Error('Only image files (JPEG, PNG, GIF) are allowed'), false); // Reject the file
  }
};

// Export the multer upload instance with storage and fileFilter configuration
export const upload = multer({
  storage: storage,
  fileFilter: fileFilter, // Apply file type filtering
  limits: {
    fileSize: 5 * 1024 * 1024, // Limit file size to 5MB (Optional)
  },
});
