import express from 'express'
import pdfController from '../controllers/pdfController'

const router = express.Router()

router.post('/merge-pdf', pdfController.mergePdf)
router.get('/download/:filename', pdfController.downloadPdf)

export default router
