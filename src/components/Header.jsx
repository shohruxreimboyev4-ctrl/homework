import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div className='flex justify-between items-center p-4 shadow-md '>
        <div>
            <h2>Logo</h2>
        </div>
        <div>
            <ul className='flex items-center gap-4'>
                <li><NavLink className={({isActive}) => (isActive ? "text-blue-700" : "")} to="/">Home</NavLink></li>
                <li><NavLink className={({isActive}) => (isActive ? "text-blue-700" : "")} to="/about">About</NavLink></li>
                <li><NavLink className={({isActive}) => (isActive ? "text-blue-700" : "")} to="/contact">Contact</NavLink></li>
                <li><NavLink className={({isActive}) => (isActive ? "text-blue-700" : "")} to="/blog">Blog</NavLink></li>
            </ul>
        </div>
        <div>
            <button className='w-[200px] bg-cyan-700 p-2 rounded-md cursor-pointer'>Abdulvoris</button>
        </div>
    </div>
  )
}

export default Header