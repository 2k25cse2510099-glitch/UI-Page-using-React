import React from 'react'

const RightcardContent = (props) => {
  return (
    
      <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col  justify-between'>
            <h2 className='bg-white rounded-full h-8 w-8 flex justify-center items-center font-bold text-2xl'>{props.id+1}</h2>
            <div>
                <p className='text-sm leading-relaxed text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
                <button className='bg-blue-500 text-white font-medium px-2 py-1 rounded-full'>{props.tag}</button>
                <button className='bg-blue-500 text-white font-medium px-1 py-0.7 rounded-full' ><i className="ri-arrow-right-line"></i></button>
            </div>

        </div>
    
  )
}

export default RightcardContent
