import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/about'
import Contact from './pages/Contact'
import ProductPage from './pages/ProductPage'

const App = () => {
  return (
    <div>     
    <Navbar />

    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/about' element={<About />}/>
      <Route path='/contact' element={<Contact />}/>
      <Route path='/product' element={<ProductPage />}/>
    </Routes>
    </div>
  )
}

export default App