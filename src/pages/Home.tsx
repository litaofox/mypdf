import { useState, useCallback } from 'react'
import { Layers, Loader2, AlertCircle } from 'lucide-react'
import FileUploader from '../components/FileUploader'
import FileList, { UploadedFile } from '../components/FileList'
import DownloadArea from '../components/DownloadArea'
import { mergePdf } from '../utils/api'

export default function Home() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isMerging, setIsMerging] = useState(false)
  const [error, setError] = useState<string>('')
  const [mergedResult, setMergedResult] = useState<{
    filename: string
    url: string
    size: number
  } | null>(null)

  const handleFilesAdded = useCallback((newFiles: File[]) => {
    setError('')
    const uploadedFiles: UploadedFile[] = newFiles.map(file => ({
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: file.name,
      size: file.size,
      file,
    }))
    setFiles(prev => [...prev, ...uploadedFiles])
  }, [])

  const handleRemoveFile = useCallback((id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id))
  }, [])

  const handleClearFiles = useCallback(() => {
    setFiles([])
    setError('')
    setMergedResult(null)
  }, [])

  const handleMerge = useCallback(async () => {
    if (files.length === 0) {
      setError('请先选择要合并的PDF文件')
      return
    }

    setIsMerging(true)
    setError('')

    try {
      const response = await mergePdf(files.map(f => f.file))
      
      if (response.success) {
        setMergedResult({
          filename: response.filename,
          url: response.url,
          size: response.size,
        })
      } else {
        setError(response.message || '合并失败')
      }
    } catch (err) {
      setError('网络错误，请稍后重试')
    } finally {
      setIsMerging(false)
    }
  }, [files])

  const handleDownload = useCallback(() => {
    if (mergedResult) {
      window.location.href = mergedResult.url
    }
  }, [mergedResult])

  const handleReset = useCallback(() => {
    setMergedResult(null)
    setFiles([])
    setError('')
  }, [])

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
            <Layers className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">PDF合并工具</h1>
          <p className="text-white/80">上传多个PDF文件，一键合并为一个文件</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6">
          {error && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-lg p-4">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {mergedResult ? (
            <DownloadArea
              filename={mergedResult.filename}
              url={mergedResult.url}
              size={mergedResult.size}
              onDownload={handleDownload}
              onReset={handleReset}
            />
          ) : (
            <>
              <FileUploader onFilesAdded={handleFilesAdded} />

              {files.length > 0 && (
                <FileList
                  files={files}
                  onRemove={handleRemoveFile}
                  onClear={handleClearFiles}
                />
              )}

              <div className="flex items-center justify-center">
                <button
                  onClick={handleMerge}
                  disabled={isMerging || files.length === 0}
                  className={`
                    w-full max-w-xs bg-primary hover:bg-primary/90 disabled:bg-gray-300 
                    text-white font-bold py-4 px-8 rounded-xl
                    transition-all duration-300 flex items-center justify-center gap-2
                    shadow-lg hover:shadow-xl hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed
                  `}
                >
                  {isMerging ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      合并中...
                    </>
                  ) : (
                    <>
                      <Layers className="w-5 h-5" />
                      合并PDF
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>

        <div className="text-center mt-6 text-white/60 text-sm">
          <p>您的文件仅用于合并处理，不会被保存或上传到云端</p>
        </div>
      </div>
    </div>
  )
}
