import { createSlice,} from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Task {
  id: string
  title: string
  description?: string
  priority: 'Urgent' | 'High' | 'Medium' | 'Low'
  dueDate?: string
  assignedTo?: string
}

export interface Column {
  id: string
  title: string
  color: string
  tasks: Task[]
}

export interface ColumnsState {
  columns: Column[]
}

const initialState: ColumnsState = {
  columns: [
    {
      id: 'col-1',
      title: 'To Do',
      color: 'bg-gray-500',
      tasks: [
        { id: 'task-1', title: 'Task 1', priority: 'High', description: 'Sample task', assignedTo: 'John' },
        { id: 'task-2', title: 'Task 2', priority: 'Medium' },
        { id: 'task-3', title: 'Task 3', priority: 'Low' },
      ],
    },
    {
      id: 'col-2',
      title: 'In Progress',
      color: 'bg-blue-500',
      tasks: [
        { id: 'task-4', title: 'Task 4', priority: 'Urgent' },
        { id: 'task-5', title: 'Task 5', priority: 'Medium' },
      ],
    },
    {
      id: 'col-3',
      title: 'Done',
      color: 'bg-green-500',
      tasks: [
        { id: 'task-6', title: 'Task 6', priority: 'Low' },
      ],
    },
  ],
}

const columnsSlice = createSlice({
  name: 'columns',
  initialState,
  reducers: {
    addColumn: (state, action: PayloadAction<Column>) => {
      state.columns.push(action.payload)
    },
    deleteColumn: (state, action: PayloadAction<string>) => {
      const columnIndex = state.columns.findIndex(col => col.id === action.payload)
      if (columnIndex === -1) return
      
      // Only delete if column is empty
      const column = state.columns[columnIndex]
      if (column.tasks.length === 0) {
        state.columns.splice(columnIndex, 1)
      }
    },
    reorderColumns: (state, action: PayloadAction<Column[]>) => {
      state.columns = action.payload
    },
    addTask: (state, action: PayloadAction<{ columnId: string; task: Task }>) => {
      const column = state.columns.find(col => col.id === action.payload.columnId)
      if (column) {
        column.tasks.push(action.payload.task)
      }
    },
    deleteTask: (state, action: PayloadAction<{ columnId: string; taskId: string }>) => {
      const column = state.columns.find(col => col.id === action.payload.columnId)
      if (column) {
        column.tasks = column.tasks.filter(task => task.id !== action.payload.taskId)
      }
    },
    moveTask: (state, action: PayloadAction<{
      taskId: string
      sourceColumnId: string
      destinationColumnId: string
      destinationIndex: number
    }>) => {
      const { taskId, sourceColumnId, destinationColumnId, destinationIndex } = action.payload
      
      // Find source column and task\
      const sourceColumn = state.columns.find(col => col.id === sourceColumnId)
      if (!sourceColumn) return
      
      const taskIndex = sourceColumn.tasks.findIndex(task => task.id === taskId)
      if (taskIndex === -1) return
      
      const [task] = sourceColumn.tasks.splice(taskIndex, 1)
      
      // Find destination column and add task
      const destColumn = state.columns.find(col => col.id === destinationColumnId)
      if (!destColumn) return
      
      destColumn.tasks.splice(destinationIndex, 0, task)
    },
  },
})

export const { addColumn, deleteColumn, reorderColumns, addTask, deleteTask, moveTask } = columnsSlice.actions
export default columnsSlice.reducer
