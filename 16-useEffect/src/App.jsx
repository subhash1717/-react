import React, { useEffect, useState } from 'react'

// const App = () => {
//   const [num, setnum] = useState(0)
//   const [num2, setnum2] = useState(100)


//   useEffect(function() {
//     console.log("use effect os running.....")
//   },[num])


//   return (
//     <div>
//       <h1>value of num    {num}</h1>

//       <h2>value of num2      {num2}</h2>

//       <button onMouseEnter={()=>{
//         setnum(num + 1)
//       }} 
//        onMouseLeave={()=>{
//         setnum2(num2 + 10)
//        }}
//       >
//         Hover</button>
//     </div>
//   )
// }

// export default App


const App = () => {
  const [A, setA] = useState(0)
  const [B, setB] = useState(0)

  function aChanging(){
    console.log('a ki value change ho gyi');
  }
  function bChanging(){
    console.log('b ki value change ho gyi');
  }

  useEffect(function(){
    aChanging()
    console.log('useEffect is running......')
  },[A])

  useEffect(function(){
    bChanging()
    console.log('useEffect is running.....')
  },[B])


  return (
    <div>
      <h1>A is {A}</h1>
      <h1>B is {B}</h1>

      <button onClick={()=>{
        setA(A+1)
      }}>
        change A
      </button>

      <button onClick={()=>{
        setB(B-1)
      }}
      >change B</button>
    </div>
  )
}

export default App