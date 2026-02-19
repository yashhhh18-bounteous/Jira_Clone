import React from 'react'
import { useDroppable } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import TaskCard from './TaskCard'
import type { Task } from '../../store/columnsSlice'

interface ColumnProps {
  id: string
  title: string
  color: string
  tasks: Task[]
}

const Column: React.FC<ColumnProps> = ({ id, title, color, tasks }) => {
  const { setNodeRef } = useDroppable({
    id,
  })

  const taskIds = tasks.map(task => task.id)

  return (
    <div
      ref={setNodeRef}
      className='w-70 bg-gray-100 rounded-lg p-4 min-h-full flex flex-col flex-shrink-0'
    >
      <div className='mb-4'>
        <div className='flex items-center gap-2'>
          <div className={`w-3 h-3 rounded-full ${color}`}></div>
          <h3 className='font-semibold text-gray-900'>{title}</h3>
          <span className='ml-auto bg-gray-300 text-gray-700 text-xs font-medium px-2 py-1 rounded-full'>
            {tasks.length}
          </span>
        </div>
      </div>

      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <div className='space-y-3 overflow-y-auto pr-1'>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              description={task.description}
              priority={task.priority}
              dueDate={task.dueDate}
              assignedTo={task.assignedTo}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  )
}

export default Column