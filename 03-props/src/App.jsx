import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
      {/* <div className='card'>
        <img src="https://images.unsplash.com/photo-1797278065124-48dbb796740a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
          <h1>Hellooo from props</h1>
          <p>Loream ak khtranak kutta h</p>
          <button>View Profile</button>
      </div> */}
      {/* <h1>HAPP</h1> */}
      <Card user = 'Aman' age = {18} img = 'https://images.unsplash.com/photo-1794109247154-c2371554494d?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
      <Card user = 'Jhen' age = {20} img = 'https://images.unsplash.com/photo-1796785570509-04e456033ab1?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
      <Card user = 'Hehni' age = {24} img = 'https://images.unsplash.com/photo-1797278065124-48dbb796740a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
      
    </div>
  )
}

export default App
