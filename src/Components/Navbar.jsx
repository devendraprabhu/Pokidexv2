import React from 'react'
import svg from '../assets/react.svg'


const Navbar = () => {
  return (
    <div className='bg-white  flex items-center px-4
     justify-center h-fit'>
        <img src={svg} alt="" id="react"/>
        <h1 className='text-black text-3xl font-bold m-5'>
            PokemonDex
        </h1>
        
    </div>
  )
}

export default Navbar