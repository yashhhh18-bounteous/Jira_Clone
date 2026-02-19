import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Board from './components/Board'
import CreateTaskModal from './components/CreateTaskModal'
import SettingsModal from './components/SettingsModal'
import TaskDetailsModal from './components/TaskDetailsModal'

function App() {
  return (
    <>
      <div className='h-screen flex flex-col'>
        <Navbar />
        <div className='flex flex-1 overflow-hidden'>
          <Sidebar />
          <Board />
        </div>
      </div>
      <CreateTaskModal />
      <SettingsModal />
      <TaskDetailsModal />
    </>
  )
}

export default App
