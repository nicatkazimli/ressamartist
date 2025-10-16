import React from 'react'
import { BrowserRouter as Router, Routes,Route,Link } from 'react-router-dom'
import Home from './Menu/Home/Home'
import About from './Menu/About/About'
import Portfolio from './Menu/Portfolio/Portfolio'
import Contact from './Menu/Contact/Contact'
import Header from './Layout/Header/Header'

const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route  path='/' element={<Home />} />
        <Route  path='/About' element={<About />}  />
        <Route  path='/Portfolio' element={<Portfolio />} />
        <Route  path='/Contact' element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default App
