 import React, { useState } from 'react'

// const App = () => {

// const [num, setNum] = useState({User:'subh',age:23})

// const btnClicked= ()=>{
//   const newNum = {...num} // num current value saved in newNum(destructuring)
//   newNum.User = 'Aman'
//   newNum.age = 25
//   setNum(newNum)
//   console.log(num.User)
// }
//   return (
//     <div>
//       <h1>{num.User}, {num.age}</h1>
//       <button onClick={btnClicked}>click</button>
//     </div>
//   )
// }

// export default App





// const App = () => {

//   const [num, setNum] = useState([10,20,30])
//   function btnclicked(){
//     const newNum = [...num]
//     newNum.push(99)
//     setNum(newNum)
//   }

//   return (
//      <div>
//        <h1>{num}</h1>
//        <button onClick={btnclicked}>click</button>
//      </div>
//   )
// }

// export default App




// const App = () => {
//   const [num, setNum] = useState({user: 'Rishi', age:20})

//   const btnclicked = ()=>{
//     setNum(prev=>({...prev,age:50})) //same work doing some upper functions using deep copy 
//   }
//   return (
//     <div>
//       <h1>{num.user}, {num.age}</h1>
//       <button onClick={btnclicked}>click</button>
//     </div>
//   )
// }

// export default App



const App = () => {

  const [num, setNum] = useState(10)
  const btnclicked = ()=>{
    setNum(prev=>(prev+1))
    setNum(prev=>(prev+1))//batch update
    setNum(prev=>(prev+1))
    console.log(num)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnclicked}>click</button>
    </div>
  )
}

export default App