import React, { useContext } from 'react'
import Nav2 from './Nav2.jsx'
import { themeDataContext } from '../context/ThemeContext.jsx'

const Navbar = () => {
  
  const[theme] = useContext(themeDataContext)

  return (
    <div className={theme}>
      <h2>Sheriyans</h2>
      <Nav2 />
    </div>
  )
}

export default Navbar