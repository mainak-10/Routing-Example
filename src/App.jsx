import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Course from './pages/Course'
import About from './pages/About'
import Product from './pages/Product'
import CoueseDetails from './pages/CourseDetails'
import NotFound from './pages/NotFound'
import Men from './pages/Men'
import Women from './pages/Women'
import Kid from './pages/Kid'
import NavBar2 from './components/NavBar2'
import Footer from './components/Footer'
const App = () => {
  return (
    <>
      <Navbar />
      <NavBar2/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/course' element={<Course />} />
        <Route path='/course/:xyz' element={<CoueseDetails />} />

        <Route path='/product' element={<Product />}>
          <Route path='men' element={<Men/>}/>
          <Route path='women' element={<Women/>}/>
          <Route path='kid' element={<Kid/>}/>
        </Route>

        <Route path='*' element={<NotFound />} />
        <Route />

      </Routes>
      <Footer/>
    </>
  )
}

export default App
