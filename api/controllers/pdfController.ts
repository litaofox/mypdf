import { Request, Response } from 'express'
import multer from 'multer'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { mergePdfFiles } from '../services/pdfService'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const uploadDir = path.join(__dirname, '../uploads')
const downloadDir = path.join(__dirname, '../downloads')

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir)
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`)
  },
})

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true)
    } else {
      cb(new Error('Only PDF files are allowed'))
    }
  },
})

const mergePdf = async (req: Request, res: Response) => {
  try {
    upload.array('files')(req, res, async (err) => {
      if (err) {
        return res.status(400).json({ success: false, message: err.message })
      }

      const files = req.files as Express.Multer.File[]

      if (!files || files.length === 0) {
        return res.status(400).json({ success: false, message: 'No files uploaded' })
      }

      if (files.length === 1) {
        const filePath = files[0].path
        const outputFileName = `merged-${Date.now()}.pdf`
        const outputPath = path.join(downloadDir, outputFileName)
        fs.copyFileSync(filePath, outputPath)
        
        files.forEach(f => fs.unlinkSync(f.path))
        
        return res.json({
          success: true,
          filename: outputFileName,
          url: `/api/download/${outputFileName}`,
          size: fs.statSync(outputPath).size,
        })
      }

      const filePaths = files.map(file => file.path)
      const outputFileName = `merged-${Date.now()}.pdf`
      const outputPath = path.join(downloadDir, outputFileName)

      await mergePdfFiles(filePaths, outputPath)

      files.forEach(f => fs.unlinkSync(f.path))

      res.json({
        success: true,
        filename: outputFileName,
        url: `/api/download/${outputFileName}`,
        size: fs.statSync(outputPath).size,
      })
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to merge PDF files' })
  }
}

const downloadPdf = (req: Request, res: Response) => {
  const filename = req.params.filename
  const filePath = path.join(downloadDir, filename)

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ success: false, message: 'File not found' })
  }

  res.download(filePath, filename, (err) => {
    if (err) {
      res.status(500).json({ success: false, message: 'Failed to download file' })
    } else {
      setTimeout(() => {
        fs.unlinkSync(filePath)
      }, 5000)
    }
  })
}

export default { mergePdf, downloadPdf }
