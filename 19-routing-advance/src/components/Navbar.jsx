import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex px-8 py-4 items-center justify-between bg-cyan-300'>
        <h2 className='text-2xl font-bold'>Sheriyans</h2>
        <div className='flex gap-8'>
          <Link className='text-lg font-bold' to="/" >Home</Link>
          <Link className='text-lg font-bold' to="/about">About</Link>
          <Link className='text-lg font-bold' to="/product">Product</Link>  
          <Link className='text-lg font-bold' to="/cources">Cources</Link>
        </div>
    </div>
  )
}

export default Navbar