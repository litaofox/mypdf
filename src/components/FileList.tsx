import { FileText, Trash2, ArrowUpDown } from 'lucide-react'

export interface UploadedFile {
  id: string
  name: string
  size: number
  file: File
}

interface FileListProps {
  files: UploadedFile[]
  onRemove: (id: string) => void
  onClear: () => void
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export default function FileList({ files, onRemove, onClear }: FileListProps) {
  if (files.length === 0) return null

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-700">已选择 {files.length} 个文件</h3>
        </div>
        <button
          onClick={onClear}
          className="text-sm text-gray-500 hover:text-red-500 transition-colors flex items-center gap-1"
        >
          <Trash2 className="w-4 h-4" />
          清空全部
        </button>
      </div>

      <div className="space-y-2">
        {files.map((file, index) => (
          <div
            key={file.id}
            className="flex items-center gap-3 bg-white rounded-lg border border-gray-200 px-4 py-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold text-primary">{index + 1}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-700 truncate">
                {file.name}
              </p>
              <p className="text-xs text-gray-400">{formatFileSize(file.size)}</p>
            </div>
            <button
              onClick={() => onRemove(file.id)}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
        <ArrowUpDown className="w-4 h-4" />
        <span>文件将按照当前顺序合并</span>
      </div>
    </div>
  )
}
