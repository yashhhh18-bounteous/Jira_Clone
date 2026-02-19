import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { X, Trash2, GripVertical } from 'lucide-react'
import { Button } from './ui/button'
import { closeSettingsModal } from '../store/modalSlice'
import { addColumn, deleteColumn, reorderColumns } from '../store/columnsSlice'
import type { RootState } from '../store/store'
import type { Column } from '../store/columnsSlice'

const SettingsModal = () => {
  const dispatch = useDispatch()
  const settingsOpen = useSelector((state: RootState) => state.modal.settingsOpen)
  const columns = useSelector((state: RootState) => state.columns.columns)
  
  const [newColumnTitle, setNewColumnTitle] = useState('')
  const [columnColor, setColumnColor] = useState('bg-gray-500')
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const colorOptions = [
    { name: 'Gray', value: 'bg-gray-500' },
    { name: 'Blue', value: 'bg-blue-500' },
    { name: 'Green', value: 'bg-green-500' },
    { name: 'Red', value: 'bg-red-500' },
    { name: 'Yellow', value: 'bg-yellow-500' },
    { name: 'Purple', value: 'bg-purple-500' },
  ]

  const handleAddColumn = () => {
    if (!newColumnTitle.trim()) {
      alert('Please enter a column title')
      return
    }

    const newColumn: Column = {
      id: `col-${Date.now()}`,
      title: newColumnTitle,
      color: columnColor,
      tasks: [],
    }

    dispatch(addColumn(newColumn))
    setNewColumnTitle('')
    setColumnColor('bg-gray-500')
  }

  const handleDeleteColumn = (columnId: string) => {
    const column = columns.find(col => col.id === columnId)
    if (!column) return

    if (column.tasks.length > 0) {
      alert('Cannot delete column with tasks. Please move or delete all tasks first.')
      return
    }

    dispatch(deleteColumn(columnId))
  }

  const handleDragStart = (column: Column) => {
    setDraggedColumn(column)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    setDragOverIndex(index)
  }

  const handleDragLeave = () => {
    setDragOverIndex(null)
  }

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()
    setDragOverIndex(null)

    if (!draggedColumn) return

    const draggedIndex = columns.findIndex(col => col.id === draggedColumn.id)
    if (draggedIndex === -1) return

    const newColumns = [...columns]
    const [draggedCol] = newColumns.splice(draggedIndex, 1)
    newColumns.splice(dropIndex, 0, draggedCol)

    dispatch(reorderColumns(newColumns))
    setDraggedColumn(null)
  }

  if (!settingsOpen) return null

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
      <div className='bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto'>
        {/* Header */}
        <div className='flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white'>
          <h2 className='text-xl font-bold text-gray-900'>Board Settings</h2>
          <button
            onClick={() => dispatch(closeSettingsModal())}
            className='p-1 hover:bg-gray-100 rounded-lg transition-colors'
          >
            <X size={20} className='text-gray-500' />
          </button>
        </div>

        {/* Content */}
        <div className='p-6 space-y-8'>
          {/* Add Column Section */}
          <div>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>Create New Column</h3>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Column Title
                </label>
                <input
                  type='text'
                  value={newColumnTitle}
                  onChange={(e) => setNewColumnTitle(e.target.value)}
                  placeholder='e.g., Testing, Review, Backlog'
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Column Color
                </label>
                <div className='flex flex-wrap gap-3'>
                  {colorOptions.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setColumnColor(color.value)}
                      className={`w-10 h-10 rounded-lg ${color.value} border-2 transition-all ${
                        columnColor === color.value
                          ? 'border-gray-900 scale-110'
                          : 'border-transparent'
                      }`}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              <Button
                onClick={handleAddColumn}
                variant='default'
                className='w-full'
              >
                Create Column
              </Button>
            </div>
          </div>

          {/* Manage Columns Section */}
          <div>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>Manage Columns</h3>
            <div className='space-y-2'>
              {columns.map((column, index) => (
                <div
                  key={column.id}
                  draggable
                  onDragStart={() => handleDragStart(column)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, index)}
                  className={`flex items-center gap-3 p-3 border border-gray-200 rounded-lg transition-all ${
                    dragOverIndex === index
                      ? 'bg-blue-50 border-blue-300'
                      : 'bg-gray-50 hover:bg-gray-100'
                  } ${draggedColumn?.id === column.id ? 'opacity-50' : ''}`}
                >
                  <GripVertical size={18} className='text-gray-400 cursor-grab active:cursor-grabbing' />
                  
                  <div className='flex-1'>
                    <div className='flex items-center gap-2'>
                      <div className={`w-3 h-3 rounded-full ${column.color}`}></div>
                      <span className='font-medium text-gray-900'>{column.title}</span>
                      <span className='text-xs text-gray-500'>
                        ({column.tasks.length} task{column.tasks.length !== 1 ? 's' : ''})
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteColumn(column.id)}
                    disabled={column.tasks.length > 0}
                    className={`p-2 rounded-lg transition-colors ${
                      column.tasks.length > 0
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-red-600 hover:bg-red-50'
                    }`}
                    title={
                      column.tasks.length > 0
                        ? 'Cannot delete column with tasks'
                        : 'Delete column'
                    }
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
            <p className='text-xs text-gray-500 mt-3'>
              💡 Drag and drop columns to reorder them. Delete is only available for empty columns.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className='flex justify-end gap-3 px-6 py-4 border-t sticky bottom-0 bg-white'>
          <Button
            variant='outline'
            onClick={() => dispatch(closeSettingsModal())}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}

export default SettingsModal
