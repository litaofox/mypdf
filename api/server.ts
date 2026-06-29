import express from 'express'
import cors from 'cors'
import pdfRoutes from './routes/pdfRoutes'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

app.use('/api', pdfRoutes)

app.use('/downloads', express.static(path.join(__dirname, 'downloads')))

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
