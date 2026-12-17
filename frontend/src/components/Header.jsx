import React, {useState} from 'react';
import {Link} from "react-router-dom";
import { User, Menu, X } from "lucide-react";


const Header = () => {

    const [isOpen, setIsOpen] = useState(false);

    return (
            <header className='w-full px-6 md:px-10 py-5 md:py-7 bg-paper font-sans text-sm font-semibold text-ink border-b-[1.5px] border-ink'>

                {/* top navbar  */}
                <div className='flex justify-between items-center'>
                  <div className='font-display text-[29px] font-extrabold'>
                    FindIt
                    <span className='text-tag'>.</span>
                </div>

                {/* desktop nav  */}
                <nav className='hidden md:block'>
                    <ul className='flex flex-row gap-5 '>
                        <li className='hover:underline'><Link to="/">Home</Link></li>
                        <li className='hover:underline'><Link to="/browse">Browse Items</Link></li>
                        <li className='hover:underline'><a href="#">How It Works</a></li>
                        <li className='hover:underline'><Link to="/sign-in-required/lost">Report Lost</Link></li>
                        <li className='hover:underline'><Link to="/sign-in-required/found">Report Found</Link></li>
                    </ul>
                </nav>
                
                {/* right side button  */}
                <div className="flex items-center gap-2">
                    {/*login button  */}
                    <button className='flex item-center gap-1 h px-2 md:px-4 py-2 justify-center items-center  border-2 border-ink bg-white text-ink font-sans hover:cursor-pointer hover:translate-y-0.5 hover:shadow-tag transition-all duration-200'>
                    <span><User size={18} className="text-ink" /></span>
                    Login
                </button>

                {/* mobile only */}
                <button className='md:hidden p-2 flex justify-center border-2 border-ink cursor-pointer bg-white'
                onClick = {() => setIsOpen(!isOpen)}
                    aria-label = {isOpen ? "Close menu" : "Open menu"}
                    aria-expanded = {isOpen}
                    aria-controls = "mobile-menu"
                    
                >
                    {isOpen ? <X size={18} /> : 
                    <Menu size={18} className='text-ink'/>}
                </button>
            </div>  
        </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <nav id="mobile-menu" className="md:hidden mt-4 border-t border-ink/30 pt-4 ">
                    <ul className="grid grid-cols-2 gap-y-4 gap-x-6 text-center">
                        <li ><a href="#" onClick={() => setIsOpen(false)}>Browse Items</a></li>
                        <li><a href="#" onClick={() => setIsOpen(false)}>How It Works</a></li>
                        <li><Link to="/sign-in-required/lost" onClick={closeMenu}>Report Lost</Link></li>
                        <li><Link to="/sign-in-required/found" onClick={closeMenu}>Report Found</Link></li>
                    </ul>
                </nav>
            )}
        

                
                
        </header>
    )
}

export default Header