import axios from 'axios'
import { useState } from 'react'

const App = () => {
  const [data, setdata] = useState([])

  // //fetching Data though {fetch}
  // const getData = async()=>{
  //   const response = await fetch('https://jsonplaceholder.typicode.com/users')
  //   const Data = await response.json()
  //   console.log(Data)
  // }

  const getData = async() =>{{
    const response = await axios.get('https://picsum.photos/v2/list')
    console.log(response.data)
    setdata(response.data)
  }}


  return (
    <div>
      <button onClick={getData}>GetData</button>
      <div>
        {data.map(function(elem, idx){
          return <h1>hello, {elem.author} {idx}</h1>
        })}
      </div>
    </div>
  )
}

export default App