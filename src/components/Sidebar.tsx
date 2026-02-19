
import { LayoutGrid} from 'lucide-react'

const Sidebar = () => {
  const boards = ['Board 1']
  
  return (
    <div className='w-64 border-r bg-gray-50 p-4 flex flex-col'>
      <div className='mb-6'>
        <h2 className='text-lg font-bold text-gray-900 mb-4'>Projects</h2>
        <div className='space-y-2'>
          {boards.map((board, idx) => (
            <div
              key={idx}
              className='flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-200 cursor-pointer transition-colors'
            >
              <LayoutGrid size={18} className='text-gray-600' />
              <span className='text-sm text-gray-700'>{board}</span>
            </div>
          ))}
        </div>
      </div>


    </div>
  )
}

export default Sidebar