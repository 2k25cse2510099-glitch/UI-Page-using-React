import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightcardContent from './RightcardContent'

const RightCard = (props) => {
  return (
    <div className='h-full shrink-0 w-70 relative overflow-hidden rounded-3xl'>
        <img  className='h-full w-full object-cover' src={props.img} alt="" />
        <RightcardContent  id={props.id} tag={props.tag}/>
    </div>
    
  )
}

export default RightCard
