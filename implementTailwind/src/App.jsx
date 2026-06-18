import React from 'react'
import Section1 from './components/section1/section1'


const App = () => {
  const users=[{
    img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww',
    
    intro:'',
    
    tag:'Satisfied'

  },
  {
    img:'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww',
    
    intro:'',
    
    tag:'Underserved'
  },
  {
    img:'https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww',
    
    intro:'',

    tag:'Underbanked'
  },]
  return (
    <div >
      
      <Section1 users={users}/>

    </div>
  )
}

export default App
