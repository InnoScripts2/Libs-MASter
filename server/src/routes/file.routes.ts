import { Router } from 'express';

import * as fileController from '../controllers/file.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { upload } from '../config/multer';

const router = Router();

router.post('/', authenticate, upload.single('file'), fileController.uploadFile);
router.delete('/:id', authenticate, fileController.removeFile);

export default router;
