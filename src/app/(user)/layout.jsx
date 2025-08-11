import React from 'react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'

const UserLayout = ({children}) => {
  return (
    <div className='flex flex-col w-full h-full'>
     <Header/>
     {children}
     <Footer/>
    </div>
  )
}

export default UserLayout