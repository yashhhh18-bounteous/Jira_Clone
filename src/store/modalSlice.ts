import { createSlice} from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Task } from './columnsSlice'

export interface ModalState {
  isOpen: boolean
  selectedColumnId: string | null
  settingsOpen: boolean
  taskDetailsOpen: boolean
  selectedTask: Task | null
  selectedTaskColumnId: string | null
}

const initialState: ModalState = {
  isOpen: false,
  selectedColumnId: null,
  settingsOpen: false,
  taskDetailsOpen: false,
  selectedTask: null,
  selectedTaskColumnId: null,
}

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<string>) => {
      state.isOpen = true
      state.selectedColumnId = action.payload
    },
    closeModal: (state) => {
      state.isOpen = false
      state.selectedColumnId = null
    },
    openSettingsModal: (state) => {
      state.settingsOpen = true
    },
    closeSettingsModal: (state) => {
      state.settingsOpen = false
    },
    openTaskDetailsModal: (state, action: PayloadAction<{ task: Task; columnId: string }>) => {
      state.taskDetailsOpen = true
      state.selectedTask = action.payload.task
      state.selectedTaskColumnId = action.payload.columnId
    },
    closeTaskDetailsModal: (state) => {
      state.taskDetailsOpen = false
      state.selectedTask = null
      state.selectedTaskColumnId = null
    },
  },
})

export const { openModal, closeModal, openSettingsModal, closeSettingsModal, openTaskDetailsModal, closeTaskDetailsModal } = modalSlice.actions
export default modalSlice.reducer
