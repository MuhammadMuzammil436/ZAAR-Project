import React from 'react'

export const InputField = (props) => {
    const { text, type = 'text', children, functions, name, value } = props;
    return (
        <div className='flex flex-col gap-1'>
            <label htmlFor={text} className='uppercase text-xs' > {text} {children}</label>
            <input type={type} name={name} className='outline-none border-1 borer-black px-2 py-2 text-sm' placeholder={`Enter the ${text}`} value={value} onChange={functions} />
        </div>
    )
}