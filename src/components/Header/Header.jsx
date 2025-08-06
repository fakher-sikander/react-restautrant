import React from 'react'
import {Link, NavLink} from 'react-router-dom'

function Header() {
  return (
    <>
   <div className="bg-purple-100 w-screen fixed top-0 left-0 h-20 flex flex-row justify-between items-center">

         <img src="https://marketplace.canva.com/EAFaFUz4aKo/3/0/1600w/canva-yellow-abstract-cooking-fire-free-logo-tn1zF-_cG9c.jpg"
        className="h-12 w-12 ml-6"/>

        <div className="flex flex-row justify-between items-center mx-4 p-3 cursor-pointer gap-4">
            <Link to="/" className="block sm:inline text-xl hover:bg-primary-300 transition border-0 rounded-xl px-2 py-1 hover:text-blue-400">
            Home
            </Link >

            <Link to="/About" className="block sm:inline text-xl hover:bg-primary-300 transition border-0 rounded-xl px-2 py-1 hover:text-blue-400">
            About
            </Link>

            <Link to="/Contact" className="block sm:inline text-xl hover:bg-primary-300 transition border-0 rounded-xl px-2 py-1 hover:text-blue-400">
            Contact
            </Link>
        </div>

        <div className="flex flex-row justify-between cursor-pointer p-3 mx-4 gap-4">
            <button className="text-blue-500 px-2 py-1 border rounded-xl border-blue-400">
                log in
            </button>

            <button className="text-white px-2 py-1 border rounded-xl bg-blue-500">
                trail
            </button>
        </div>
    </div>
    </>
  )
}

export default Header