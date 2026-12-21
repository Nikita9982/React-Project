import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {

  const user = 'Harsh'
  const age = 79
  return ( 
    <div>
      <div className='card'>
      <h1>Hellooo my name is {user} i am learning React js and my age is {age}</h1> 
       {/* <p>Kya 02-components folder banakar uske andar Vite project start ho gaya?</p> */}
      </div>
       <Navbar/>
      <Card/>
      <Card/>
     
   </div>
  )
}

export default App
