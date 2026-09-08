import React from 'react'
import Card from './components/card.jsx'

function App() {
  return (
    <div className="parent">
      <Card user="John Doe" age={25} img="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZyZWUlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D" />
    </div>
  )
}

export default App