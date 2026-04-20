import fs from 'fs'
import path from 'path'

export type WorkItem = {
  name: string
  role: string
  type: 'job' | 'project'
  timeframe: string
  description: string
  url?: string
}

const WORK_FILE = path.join(process.cwd(), 'content/work/projects.json')

export function getWorkItems(): WorkItem[] {
  if (!fs.existsSync(WORK_FILE)) return []
  const raw = fs.readFileSync(WORK_FILE, 'utf-8')
  return JSON.parse(raw) as WorkItem[]
}
