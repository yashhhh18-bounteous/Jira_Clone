import { useDispatch, useSelector } from 'react-redux'
import { X, Flag, Calendar, User, Trash2 } from 'lucide-react'
import { Button } from './ui/button'
import { closeTaskDetailsModal } from '../store/modalSlice'
import { deleteTask } from '../store/columnsSlice'
import type { RootState } from '../store/store'

const TaskDetailsModal = () => {
  const dispatch = useDispatch()
  const modal = useSelector((state: RootState) => state.modal)
  const { taskDetailsOpen, selectedTask, selectedTaskColumnId } = modal

  const handleDeleteTask = () => {
    if (!selectedTask || !selectedTaskColumnId) return

    if (confirm('Are you sure you want to delete this task?')) {
      dispatch(
        deleteTask({
          columnId: selectedTaskColumnId,
          taskId: selectedTask.id,
        })
      )
      dispatch(closeTaskDetailsModal())
    }
  }

  if (!taskDetailsOpen || !selectedTask) return null

  const priorityColor = {
    Urgent: 'text-red-700 bg-red-100',
    High: 'text-red-600 bg-red-50',
    Medium: 'text-yellow-600 bg-yellow-50',
    Low: 'text-green-600 bg-green-50',
  }

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
      <div className='bg-white rounded-lg shadow-xl max-w-lg w-full mx-4'>
        {/* Header */}
        <div className='flex justify-between items-center px-6 py-4 border-b'>
          <h2 className='text-xl font-bold text-gray-900'>Task Details</h2>
          <button
            onClick={() => dispatch(closeTaskDetailsModal())}
            className='p-1 hover:bg-gray-100 rounded-lg transition-colors'
          >
            <X size={20} className='text-gray-500' />
          </button>
        </div>

        {/* Content */}
        <div className='p-6 space-y-4'>
          {/* Title */}
          <div>
            <label className='block text-sm font-medium text-gray-500 mb-1'>
              Title
            </label>
            <p className='text-lg font-semibold text-gray-900'>{selectedTask.title}</p>
          </div>

          {/* Description */}
          {selectedTask.description && (
            <div>
              <label className='block text-sm font-medium text-gray-500 mb-1'>
                Description
              </label>
              <p className='text-gray-700 whitespace-pre-wrap'>{selectedTask.description}</p>
            </div>
          )}

          {/* Priority */}
          <div>
            <label className='block text-sm font-medium text-gray-500 mb-2'>
              Priority
            </label>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg ${priorityColor[selectedTask.priority]}`}>
              <Flag size={16} />
              <span className='font-semibold'>{selectedTask.priority}</span>
            </div>
          </div>

          {/* Due Date */}
          {selectedTask.dueDate && (
            <div>
              <label className='block text-sm font-medium text-gray-500 mb-1'>
                Due Date
              </label>
              <div className='flex items-center gap-2 text-gray-700'>
                <Calendar size={18} className='text-gray-400' />
                <span>{new Date(selectedTask.dueDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}</span>
              </div>
            </div>
          )}

          {/* Assigned To */}
          {selectedTask.assignedTo && (
            <div>
              <label className='block text-sm font-medium text-gray-500 mb-1'>
                Assigned To
              </label>
              <div className='flex items-center gap-2 text-gray-700'>
                <User size={18} className='text-gray-400' />
                <span>{selectedTask.assignedTo}</span>
              </div>
            </div>
          )}

          {/* Task ID */}
          <div>
            <label className='block text-sm font-medium text-gray-500 mb-1'>
              Task ID
            </label>
            <p className='text-gray-600 font-mono text-xs'>{selectedTask.id}</p>
          </div>
        </div>

        {/* Footer */}
        <div className='flex justify-between gap-3 px-6 py-4 border-t'>
          <Button
            variant='destructive'
            onClick={handleDeleteTask}
            className='flex items-center gap-2'
          >
            <Trash2 size={18} />
            Delete Task
          </Button>
          <Button
            variant='outline'
            onClick={() => dispatch(closeTaskDetailsModal())}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}

export default TaskDetailsModal
