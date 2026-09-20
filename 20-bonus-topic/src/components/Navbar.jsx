import React from 'react'

const Navbar = (props) => {
    console.log(props)

    const changeTheme = ()=>{
        props.setTheme('Dark')
    }

  return (
    <div>
        <button onClick={changeTheme}>Change Theme</button>
    </div>
  )
}

export default Navbar