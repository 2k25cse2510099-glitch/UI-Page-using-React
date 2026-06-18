import React from 'react'
import Navbaro from './Navbar'
import Page1 from './page1'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full'>
        <Navbaro/>
        <Page1 users={props.users}/>
        
      
    </div>
  )
}

export default Section1
