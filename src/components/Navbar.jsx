import React from 'react'
import logo from '../assets/food-logo-4PF6fRLL.png';
import { FaCartShopping } from 'react-icons/fa6';
import DarkMode from './DarkMode';


const Navbar = () => {
  return (
    <>
      <div className='shadow-md bg-white text-black dark:bg-gray-900 dark:text-white duration-200 w-full'>
        <div className='container mx-auto py-5 sm:py-0'>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <img 
                src={logo} 
                alt="Foodie Zone" 
                className="w-10 h-5 object-contain"
              />
              <span className="text-2xl sm:text-3xl font-bold">Foodie</span>
            </div>
            <div className='flex gap-4'>
              <div className='inline-block px-4 py-4'>
                <DarkMode/>
             </div>
            
            <ul className=' hidden sm:flex gap-6 text-lg'>
              <li><a href="#" className='inline-block px-4 py-4 hover:text-primary'>Home</a></li>
              <li><a href="#" className='inline-block px-4 py-4 hover:text-primary'>About</a></li>
              <li><a href="#" className='inline-block px-4 py-4 hover:text-primary'>Contact</a></li>
            </ul>
            <button className='bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full hover:scale-105 duration:300 flex items-center gap-4 mb-2 m-2'>Order
              <FaCartShopping className='text-xl text-white drop-shadow-sm cursor-pointer'/>
            </button>
          </div>
        </div>
        </div>
      </div>
    </>
  )
}

export default Navbar;
