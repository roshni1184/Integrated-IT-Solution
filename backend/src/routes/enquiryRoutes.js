import { Router } from 'express'
import { createEnquiry, listEnquiries, getEnquiry, updateEnquiry, deleteEnquiry, addEnquiryNote, exportEnquiries } from '../controllers/enquiryController.js'
import { createManualEnquiry } from '../controllers/adminController.js'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { validate, validateQuery } from '../middleware/validate.js'
import { enquirySchema, updateEnquirySchema, noteSchema } from '../validation/schemas.js'
import { enquiryQuerySchema } from '../validation/querySchemas.js'
export const enquiryRouter = Router()
enquiryRouter.post('/', validate(enquirySchema), createEnquiry)
enquiryRouter.use(requireAuth)
enquiryRouter.get('/', validateQuery(enquiryQuerySchema), listEnquiries)
enquiryRouter.get('/export.csv', validateQuery(enquiryQuerySchema), exportEnquiries)
enquiryRouter.post('/manual', requireRole('admin'), validate(enquirySchema), createManualEnquiry)
enquiryRouter.get('/:id', getEnquiry)
enquiryRouter.patch('/:id', validate(updateEnquirySchema), updateEnquiry)
enquiryRouter.delete('/:id', requireRole('admin'), deleteEnquiry)
enquiryRouter.post('/:id/notes', validate(noteSchema), addEnquiryNote)
