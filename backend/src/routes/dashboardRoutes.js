import { Router } from 'express'
import { dashboardAnalytics } from '../controllers/enquiryController.js'
import { createCustomer, updateCustomer, deleteCustomer, getCustomer, listCustomers, listServiceRequests, updateServiceRequest } from '../controllers/adminController.js'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { validate, validateQuery } from '../middleware/validate.js'
import { customerSchema, updateServiceRequestSchema } from '../validation/schemas.js'
import { customerQuerySchema, serviceRequestQuerySchema } from '../validation/querySchemas.js'
export const dashboardRouter = Router()
dashboardRouter.use(requireAuth, requireRole('admin'))
dashboardRouter.get('/analytics', dashboardAnalytics)
dashboardRouter.get('/customers', validateQuery(customerQuerySchema), listCustomers)
dashboardRouter.post('/customers', validate(customerSchema), createCustomer)
dashboardRouter.patch('/customers/:id', validate(customerSchema), updateCustomer)
dashboardRouter.delete('/customers/:id', deleteCustomer)
dashboardRouter.get('/customers/:id', getCustomer)
dashboardRouter.get('/service-requests', validateQuery(serviceRequestQuerySchema), listServiceRequests)
dashboardRouter.patch('/service-requests/:id', validate(updateServiceRequestSchema), updateServiceRequest)
