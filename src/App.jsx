import React from 'react'
import Navbar from './Components/Navbar'
import Input from './Components/input'
import Pokedex from './Components/pokedex'
import { Route, Routes } from 'react-router-dom'
import Details from './Components/details'
import PageNotFound from './Components/Notfound'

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