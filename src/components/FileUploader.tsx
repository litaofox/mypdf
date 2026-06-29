import { useState, useCallback, useRef } from 'react'
import { Upload, FileText } from 'lucide-react'

interface FileUploaderProps {
  onFilesAdded: (files: File[]) => void
}

interface UploadFile extends File {
  id: string
}

export default function FileUploader({ onFilesAdded }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadingFiles, setUploadingFiles] = useState<UploadFile[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type === 'application/pdf'
    )
    
    if (files.length > 0) {
      const uploadFiles = files.map(file => ({
        ...file,
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      }))
      setUploadingFiles(prev => [...prev, ...uploadFiles])
      onFilesAdded(files)
    }
  }, [onFilesAdded])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter(file => 
      file.type === 'application/pdf'
    )
    
    if (files.length > 0) {
      const uploadFiles = files.map(file => ({
        ...file,
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      }))
      setUploadingFiles(prev => [...prev, ...uploadFiles])
      onFilesAdded(files)
    }
    
    e.target.value = ''
  }, [onFilesAdded])

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-all duration-300 ease-in-out
          ${isDragging 
            ? 'border-primary bg-primary/5 scale-[1.02] shadow-lg' 
            : 'border-gray-300 hover:border-primary hover:bg-gray-50'
          }
        `}
      >
        <div className="flex flex-col items-center gap-4">
          <div className={`
            w-16 h-16 rounded-full flex items-center justify-center
            transition-all duration-300
            ${isDragging ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}
          `}>
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-700">
              {isDragging ? '释放以上传文件' : '拖拽PDF文件到此处'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              或点击选择文件
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <FileText className="w-4 h-4" />
            <span>支持多个PDF文件同时上传</span>
          </div>
        </div>
      </div>

      {uploadingFiles.length > 0 && (
        <div className="mt-4 space-y-2">
          {uploadingFiles.map(file => (
            <div
              key={file.id}
              className="flex items-center gap-3 bg-gray-100 rounded-lg px-4 py-2"
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">
                  {file.name}
                </p>
              </div>
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
