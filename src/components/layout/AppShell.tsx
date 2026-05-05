import { useRef } from 'react'
import { PanelLeft } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { ReaderPane } from './ReaderPane'
import { TocPanel } from './TocPanel'
import { Toolbar } from '@/components/toolbar/Toolbar'
import { SearchModal } from '@/components/search/SearchModal'
import { DropZone } from '@/components/upload/DropZone'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'

export function AppShell() {
  const readerRef = useRef<HTMLDivElement>(null)
  const { isSidebarOpen, toggleSidebar, isReaderMode } = useAppStore()

  return (
    <DropZone>
      <div className="flex h-screen w-screen overflow-hidden bg-[rgb(var(--color-bg))] text-[rgb(var(--color-text))]">
        {!isSidebarOpen && !isReaderMode && (
          <Tooltip content="Open sidebar ([)" side="right">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              aria-label="Open sidebar"
              className="absolute left-2 top-2 z-30"
            >
              <PanelLeft className="h-4 w-4" />
            </Button>
          </Tooltip>
        )}

        {!isReaderMode && <Sidebar />}

        <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
          {!isReaderMode && <Toolbar />}
          <div className="flex flex-1 overflow-hidden">
            <ReaderPane ref={readerRef} />
            {!isReaderMode && <TocPanel readerRef={readerRef} />}
          </div>
        </div>

        <SearchModal />
      </div>
    </DropZone>
  )
}
