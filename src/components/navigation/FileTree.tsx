import { motion } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'
import { FileTreeNode } from './FileTreeNode'

export function FileTree() {
  const fileTree = useAppStore((s) => s.fileTree)

  return (
    <div className="space-y-0.5">
      {fileTree.map((node, i) => (
        <motion.div
          key={node.path}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.03, duration: 0.2 }}
        >
          <FileTreeNode node={node} />
        </motion.div>
      ))}
    </div>
  )
}
