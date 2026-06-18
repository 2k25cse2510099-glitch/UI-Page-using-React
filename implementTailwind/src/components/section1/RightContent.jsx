import React from 'react'
import RightCard from './RightCard'
import RightcardContent from './RightcardContent'

const RightContent = (props) => {
  return (
    <div  id ='right' className='h-full flex flex-nowrap overflow-x-auto gap-5 w-2/3 p-5 '>
        {props.users.map(function(elem ,idx){
            return <RightCard  key={idx} id={idx} img={elem.img} tag={elem.tag}/>
        })}
    </div>
  )
}

export default RightContent
