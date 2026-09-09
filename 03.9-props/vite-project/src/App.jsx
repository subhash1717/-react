import React from 'react'
import User from './components/User.jsx'

function App() {
  const arr = [10,20,30]
  return (
    <div>props example
      {arr.map(function(elem){
        return <User number={elem} />
      })}
    </div>
  )
}

export default App