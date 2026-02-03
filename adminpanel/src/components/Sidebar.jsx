import React from 'react'

const Sidebar = () => {
    return (
        <div className='w-80 h-screen bg-black flex flex-col justify-between'>
            <div>
                <div className='w-full h-20 flex items-center gap-2 px-6'>
                    <span className='bg-white px-3 py-2 rounded-md'><i className="ri-home-fill text-2xl"></i></span>
                    <div>
                        <h1 className='text-white text-xl'>Stores</h1>
                        <p className='uppercase text-gray-500 text-xs font-light'>admin panel</p>
                    </div>
                </div>
                <div className='w-full h-100 px-4 mt-6'>
                    <ul className='flex flex-col gap-1'>
                        <li className='text-gray-300 hover:bg-white hover:text-black px-2 py-2 rounded-md transition-all duration-200 cursor-pointer'><i className="ri-dashboard-fill text-2xl"></i> Dashboard</li>
                        <li className='text-gray-300 hover:bg-white hover:text-black px-2 py-2 rounded-md transition-all duration-200 cursor-pointer'><i className="ri-shopping-bag-fill text-2xl"></i> Orders</li>
                        <li className='text-gray-300 hover:bg-white hover:text-black px-2 py-2 rounded-md transition-all duration-200 cursor-pointer'><i className="ri-archive-drawer-fill text-2xl"></i> Products</li>
                        <li className='text-gray-300 hover:bg-white hover:text-black px-2 py-2 rounded-md transition-all duration-200 cursor-pointer'><i className="ri-group-fill text-2xl"></i> Products</li>
                        <li className='text-gray-300 hover:bg-white hover:text-black px-2 py-2 rounded-md transition-all duration-200 cursor-pointer'><i className="ri-bar-chart-fill text-2xl"></i> Analytics</li>
                        <li className='text-gray-300 hover:bg-white hover:text-black px-2 py-2 rounded-md transition-all duration-200 cursor-pointer'><i className="ri-megaphone-fill text-2xl"></i> Analytics</li>
                    </ul>
                </div>
            </div>
            {/* Sidebar footer */}
            <div className='px-4 flex flex-col gap-2 justify-between items-start'>
                {/* <div className='w-full h-px bg-gray-500'></div> */}
                {/* <button className='w-full text-gray-300 px-2 py-2 rounded-md cursor-pointer text-start'><i className="ri-settings-3-fill text-2xl"></i> Analytics</button> */}
                <div className='w-full mb-4 flex justify-around items-center'>
                    <img src="https://images.unsplash.com/photo-1457449940276-e8deed18bfff?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='w-14 h-14 rounded-full' alt="" />
                    <div className=''>
                        <h1 className='text-white text-lg'>Alex Revera</h1>
                        <p className='text-gray-500 text-sm font-light'>Master Admin</p>
                    </div>
                    <i className="ri-settings-3-fill text-2xl text-white"></i>
                </div>
            </div>
        </div>
    )
}

export default Sidebar