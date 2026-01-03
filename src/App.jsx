import React from 'react'
import Navbar from './components/Navbar'
import Input from './components/input'
import Pokedex from './components/pokedex'
import { Route, Routes } from 'react-router-dom'
import Details from './components/details'
import PageNotFound from './components/Notfound'

const App = () => {
  return (
    
    <div>
      
      <Navbar/>
     
      <Routes>
        <Route path='/' element={<><Input/>,<Pokedex/></>}/>
        <Route path='/pokemondetails/:id' element={<><Input/>,<Details/></>}/>
        <Route path='*' element={<PageNotFound/>}/>

      </Routes>
    </div>
    
      
    
    
  )
}

export default App