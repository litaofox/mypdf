import { PDFDocument, PDFPage } from 'pdf-lib'
import fs from 'fs'

export const mergePdfFiles = async (inputPaths: string[], outputPath: string) => {
  const mergedPdf = await PDFDocument.create()

  for (const inputPath of inputPaths) {
    const pdfBytes = fs.readFileSync(inputPath)
    const pdf = await PDFDocument.load(pdfBytes)
    const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices())
    pages.forEach((page: PDFPage) => mergedPdf.addPage(page))
  }

  const mergedBytes = await mergedPdf.save()
  fs.writeFileSync(outputPath, mergedBytes)
}
