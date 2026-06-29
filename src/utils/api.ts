export interface MergeResponse {
  success: boolean
  filename: string
  url: string
  size: number
  message?: string
}

export const mergePdf = async (files: File[]): Promise<MergeResponse> => {
  const formData = new FormData()
  files.forEach(file => formData.append('files', file))

  const response = await fetch('/api/merge-pdf', {
    method: 'POST',
    body: formData,
  })

  return response.json()
}

export const downloadPdf = (url: string) => {
  window.location.href = url
}
