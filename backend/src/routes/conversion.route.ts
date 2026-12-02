import { Router } from 'express'
import { upload } from '../middleware/upload.middleware.js'
import { conversionController } from '../controller/conversion.controller.js'
const router = Router()

router.post("/convert",upload.single('image'),conversionController.create)
export default router