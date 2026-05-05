import { useState } from 'react'
import { FolderOpen, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useFolderScanner } from '@/hooks/useFolderScanner'

export function FolderPickerButton() {
  const { scanFolder } = useFolderScanner()
  const [loading, setLoading] = useState(false)

  const handleClick = async () => {
    setLoading(true)
    try {
      await scanFolder()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button variant="solid" onClick={handleClick} disabled={loading}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FolderOpen className="h-4 w-4" />}
      Open folder
    </Button>
  )
}
