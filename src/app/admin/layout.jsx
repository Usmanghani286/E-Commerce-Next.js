import Header2 from '@/components/Header2'
import Sidebar from '@/components/Sidebar'
import React from 'react'

const AdminLayoutPage = ({Childern}) => {
  return (
    <div className='flex fles-col py-3 px-3 bg-gray-100 gap-3 w-full h-full'>
    <Sidebar/>
    <div className="flex flex-col bg-gray-100 w-full"><Header2 />
    </div>
    </div>
    

  )
}

export default AdminLayoutPage