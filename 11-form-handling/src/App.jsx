import React from 'react'

const App = () => {
  const formHandler = (e)=>{
    e.preventDefault() // prevent default behaviour of elements
    console.log("fom submitted")
  }


  return (
    <div>
      <form onSubmit={(e)=>{
        formHandler(e)
      }}>
      <input type="text" placeholder='enter the text' />
      <button>Submit</button>
      </form>
    </div>
  )
}

export default App

