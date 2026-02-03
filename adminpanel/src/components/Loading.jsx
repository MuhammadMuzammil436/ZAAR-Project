import React from 'react'

const Loading = () => {
    return (
        <div className="w-full h-screen bg-black/50 backdrop-blur-xs absolute flex justify-center items-center">
            <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
    )
}

export default Loading