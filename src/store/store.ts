
import { configureStore } from '@reduxjs/toolkit'
import columnsReducer from './columnsSlice'
import modalReducer from './modalSlice'
import {saveStateToLocalStorage } from './localStorage'





export const store = configureStore({
  reducer: {
    columns: columnsReducer,
    modal: modalReducer,
  },
  
})



store.subscribe(() => {
  saveStateToLocalStorage(store.getState())
})

export type RootState = ReturnType<typeof store.getState>
