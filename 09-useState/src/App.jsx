// import React, { useState } from 'react'

// const App = () => {
  
//   const [num, setNum] = useState(10)
//   const [users, setUsers] = useState(['Amit','Raj','Subhash'])

//   const changeNum = ()=>{
//     setNum(30)
//     setUsers(['jake','john','cena'])
//   }

//   return (
//     <div>
//       <h1>Value of num is {num} <br /> value of users{users}</h1>
//       <button onClick={changeNum}>click Here</button>
//     </div>
//   )
// }
// export default App



import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)
  function increaseNum(){
    setNum(num+1)
  }
  function decreaseNum(){
    setNum(num-1)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={function jumpby5(){
        setNum(num+5)
      }}>increase5</button>
    </div>
  )
}
export default App



