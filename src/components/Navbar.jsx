'use client'
import Image from "next/image";
import { FiMenu } from "react-icons/fi"
import React, {useState} from 'react'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="bg-blue-950 min-h-[auto]  w-full">
            <div className="flex items-center justify-between w-[96%] mx-auto py-4">
                <Image src='/carevia-logo.png' alt="carevia" width={80} height={80} />  
                <div onClick={() => setMenuOpen(!menuOpen)} className="cursor-pointer"> 
                    <FiMenu color="white" size={30} />
                </div>
            </div>

            {/* Mobile menu */}
            <div className={`overflow-hidden transition-all duration-2000 ${menuOpen ? "min-h-[165px] opacity-100" : "max-h-0 opacity-0"}`}>
                
                <div className="flex flex-col text-white items-center gap-4 py-4">  {/* padding here */}
                    <div className="cursor-pointer hover:text-green-600/60 py-3 px-6 rounded">Home</div>
                    <div className="cursor-pointer hover:text-green-600/60 py-3 px-6 border-b border-green-700/60 w-24 text-center rounded">About</div>
                    <div className="cursor-pointer hover:text-green-600/60 py-3 px-6 rounded">Services</div>
                    <div className="cursor-pointer hover:text-green-600/60 py-3 px-6 rounded">Contact Us</div>
                </div>

            </div>
        </div>
    )
}

export default Navbar
