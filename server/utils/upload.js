
import multer from 'multer';

// Use memory storage to avoid multer-gridfs-storage compatibility issues.
// Files will be written to GridFS manually in the controller.
const storage = multer.memoryStorage();
export default multer({ storage });

