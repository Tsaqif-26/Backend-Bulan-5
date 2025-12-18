import { Router } from 'express';
import { create, getAll, getById, remove, search, update } from '../controller/product.controller';
import { createProductValidation, getProductByIdValidation } from '../middleware/product.validation';
import { validate } from '../utils/validator';
import { authenticate } from '../middleware/auth.validation';
import { upload } from '../middleware/upload.middleware';

const router = Router()

router.get('/', getAll)

router.get('/:id', validate(getProductByIdValidation), getById)

router.get('/search', search);

router.post('/',authenticate, upload.single('image'), validate(createProductValidation), create)

router.put('/:id', update);

router.delete('/:id', remove);

export default router