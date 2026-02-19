import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Flag, Calendar, User, GripVertical, Eye, Trash2 } from 'lucide-react'
import { openTaskDetailsModal } from '../../store/modalSlice'
import { deleteTask } from '../../store/columnsSlice'
import type { RootState } from '../../store/store'

interface TaskCardProps {
  id: string
  title: string
  description?: string
  priority: 'Urgent' | 'High' | 'Medium' | 'Low'
  dueDate?: string
  assignedTo?: string
  columnId?: string
}

const TaskCard: React.FC<TaskCardProps> = ({
  id,
  title,
  description,
  priority,
  dueDate,
  assignedTo,
}) => {
  const dispatch = useDispatch()
  const columns = useSelector((state: RootState) => state.columns.columns)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,

  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  // Find full task from store
  const fullTask = React.useMemo(() => {
    for (const col of columns) {
      const task = col.tasks.find(t => t.id === id)
      if (task) {
        return { task, columnId: col.id }
      }
    }
    return null
  }, [id, columns])

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (fullTask) {
      dispatch(
        openTaskDetailsModal({
          task: fullTask.task,
          columnId: fullTask.columnId,
        })
      )
    }
  }

  const handleDeleteTask = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!fullTask) return

    if (confirm('Are you sure you want to delete this task?')) {
      dispatch(
        deleteTask({
          columnId: fullTask.columnId,
          taskId: id,
        })
      )
    }
  }

  const priorityColor = {
    Urgent: 'text-red-700',
    High: 'text-red-600',
    Medium: 'text-yellow-600',
    Low: 'text-green-600',
  }

  const priorityBg = {
    Urgent: 'bg-red-200',
    High: 'bg-red-50',
    Medium: 'bg-yellow-50',
    Low: 'bg-green-50',
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`${priorityBg[priority]} border border-gray-200 rounded-lg p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow ${
        isDragging ? 'shadow-lg' : ''
      }`}
    >
      <div className='flex items-start gap-2'>
        <GripVertical size={16} className='text-gray-400 flex-shrink-0 mt-1' />

        <div className='flex-1'>
          <p className='text-sm font-medium text-gray-900 mb-2'>{title}</p>

          {description && (
            <p className='text-xs text-gray-600 mb-3 line-clamp-2'>
              {description}
            </p>
          )}

          <div className='space-y-2'>
            {dueDate && (
              <div className='flex items-center gap-2 text-xs text-gray-600'>
                <Calendar size={12} />
                <span>{new Date(dueDate).toLocaleDateString()}</span>
              </div>
            )}

            {assignedTo && (
              <div className='flex items-center gap-2 text-xs text-gray-600'>
                <User size={12} />
                <span>{assignedTo}</span>
              </div>
            )}
          </div>

          <div className='flex items-center justify-between mt-3'>
            <div className='flex items-center gap-2'>
              <Flag size={14} className={priorityColor[priority]} />
              <span
                className={`text-xs font-semibold ${priorityColor[priority]}`}
              >
                {priority}
              </span>
            </div>

            <div className='flex items-center gap-1'>
              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={handleViewDetails}
                className='p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors'
                title='View details'
              >
                <Eye size={14} />
              </button>

              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={handleDeleteTask}
                className='p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors'
                title='Delete task'
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskCard
