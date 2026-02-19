const STORAGE_KEY = 'notjira_state'

export const saveStateToLocalStorage = (state: any) => {
  try {
    const serializedState = JSON.stringify(state)
    localStorage.setItem(STORAGE_KEY, serializedState)
  } catch (error) {
    console.error('Failed to save state to localStorage:', error)
  }
}

export const loadStateFromLocalStorage = (): any => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY)
    if (serializedState === null) {
      return undefined
    }
    return JSON.parse(serializedState) as any
  } catch (error) {
    console.error('Failed to load state from localStorage:', error)
    return undefined
  }
}

export const clearLocalStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Failed to clear localStorage:', error)
  }
}
