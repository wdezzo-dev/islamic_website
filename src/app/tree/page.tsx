'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Header from '@/components/layout/Header'
import { PROPHETS } from '@/lib/constants'

interface TreeNode {
  name: string
  nameAr: string
  children?: TreeNode[]
}

const familyTree: TreeNode = {
  name: 'Adam',
  nameAr: 'آدم',
  children: [
    {
      name: 'Idris',
      nameAr: 'إدريس',
    },
    {
      name: 'Nuh',
      nameAr: 'نوح',
      children: [
        {
          name: 'Sam',
          nameAr: 'سام',
          children: [
            {
              name: 'Hud',
              nameAr: 'هود',
            },
            {
              name: 'Salih',
              nameAr: 'صالح',
            },
          ],
        },
      ],
    },
    {
      name: 'Ibrahim',
      nameAr: 'إبراهيم',
      children: [
        {
          name: 'Ismail',
          nameAr: 'إسماعيل',
        },
        {
          name: 'Ishaq',
          nameAr: 'إسحاق',
          children: [
            {
              name: 'Yaqub',
              nameAr: 'يعقوب',
              children: [
                {
                  name: 'Yusuf',
                  nameAr: 'يوسف',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'Musa',
      nameAr: 'موسى',
    },
    {
      name: 'Dawud',
      nameAr: 'داود',
      children: [
        {
          name: 'Sulayman',
          nameAr: 'سليمان',
        },
      ],
    },
    {
      name: 'Isa',
      nameAr: 'عيسى',
    },
    {
      name: 'Muhammad',
      nameAr: 'محمد',
    },
  ],
}

function TreeNodeComponent({ node, depth = 0, isLast = false }: { node: TreeNode; depth?: number; isLast?: boolean }) {
  const [expanded, setExpanded] = useState(depth < 2)
  const hasChildren = node.children && node.children.length > 0

  const getColor = (depth: number) => {
    const colors = [
      'border-primary',
      'border-secondary',
      'border-gold',
      'border-primary-light',
      'border-kaaba-gray',
    ]
    return colors[depth % colors.length]
  }

  return (
    <div className="relative">
      <div className="flex items-center gap-2 py-1.5">
        {depth > 0 && (
          <div className={`w-4 h-px ${getColor(depth)}`} />
        )}
        <motion.button
          onClick={() => hasChildren && setExpanded(!expanded)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            depth === 0
              ? 'bg-primary text-on-primary text-base px-4 py-2'
              : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
          } ${hasChildren ? 'cursor-pointer' : 'cursor-default'}`}
          whileTap={{ scale: 0.97 }}
        >
          <span>{node.nameAr}</span>
          <span className="text-[10px] text-on-surface-variant hidden sm:inline">({node.name})</span>
          {hasChildren && (
            <motion.span
              animate={{ rotate: expanded ? 90 : 0 }}
              className="text-xs opacity-60"
            >
              ▶
            </motion.span>
          )}
        </motion.button>
      </div>

      {hasChildren && expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col"
        >
          <div className={`border-r-2 ${getColor(depth)} mr-3`}>
            <div className="ml-4">
              {node.children!.map((child, i) => (
                <TreeNodeComponent
                  key={child.name}
                  node={child}
                  depth={depth + 1}
                  isLast={i === node.children!.length - 1}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default function TreePage() {
  return (
    <>
      <Header title="شجرة الأنبياء" showBack showSearch />
      <main className="px-4 pt-4 pb-6">
        <div className="bg-surface-container rounded-2xl p-4 overflow-x-auto">
          <div className="min-w-[300px]">
            <TreeNodeComponent node={familyTree} />
          </div>
        </div>
        <p className="text-xs text-on-surface-variant text-center mt-4">
          اضغط على الأنبياء لفتح وإغلاق فروع الشجرة
        </p>
      </main>
    </>
  )
}
