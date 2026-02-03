import React from 'react'
import Sidebar from './Sidebar'

const Header = () => {
    return (
        <div className='flex justify-between'>
            <Sidebar />
            <div className='w-full h-20 bg-white flex justify-between items-center px-5'>
                <h1 className='text-2xl font-bold'>Overview</h1>
                <div className='flex justify-center items-center gap-3'>
                    <div className='bg-gray-100 px-4 py-1 text-gray-400 rounded-md'>
                        <i className="ri-search-line"></i>
                        <input type="text" className='text-black text-sm px-2 outline-none' />
                    </div>
                    <span className='bg-gray-100 px-2 py-1 rounded-md'><i className="ri-notification-fill text-lg"></i></span>
                    <span className='bg-gray-100 px-2 py-1 rounded-md'><i className="ri-chat-4-fill text-lg"></i></span>
                </div>
            </div>
        </div>
    )
}

export default Header