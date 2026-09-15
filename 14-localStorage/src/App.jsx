import React from 'react'

const App = () => {
  const user = {User: 'Subhash', age: 20}
  
  localStorage.setItem('user', JSON.stringify(user))

  const getUser = JSON.parse(localStorage.getItem('user'))
  console.log(getUser);
  

  return (
    <div>App</div>
  )
}

export default App