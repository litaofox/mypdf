import { Download, FileCheck, RefreshCw } from 'lucide-react'

interface DownloadAreaProps {
  filename: string
  url: string
  size: number
  onDownload: () => void
  onReset: () => void
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export default function DownloadArea({ 
  filename, 
  size, 
  onDownload, 
  onReset 
}: DownloadAreaProps) {
  return (
    <div className="w-full animate-fade-in">
      <div className="bg-gradient-to-r from-secondary/5 to-primary/5 rounded-xl p-6 border border-secondary/20">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
            <FileCheck className="w-8 h-8 text-secondary" />
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-gray-800">合并成功!</h3>
            <p className="text-sm text-gray-500 mt-1">您的PDF文件已成功合并</p>
          </div>

          <div className="w-full bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">
                  {filename}
                </p>
                <p className="text-xs text-gray-400">{formatFileSize(size)}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full">
            <button
              onClick={onDownload}
              className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:scale-[1.02]"
            >
              <Download className="w-5 h-5" />
              下载文件
            </button>
            <button
              onClick={onReset}
              className="bg-white hover:bg-gray-50 text-gray-600 font-medium py-3 px-6 rounded-lg border border-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              继续合并
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
