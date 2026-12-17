import React from 'react';
import {Link} from "react-router-dom"

const Footer = () => {
    return (
        <div>
            <footer className='w-full bg-ink text-white px-6 md:px-10 py-8 md:py-10 flex flex-col md:flex-row justify-between'>
                <div className='flex flex-col md:flex-row justify-between gap-8'>
                   <div>
                     <div className='font-display text-[29px] font-extrabold'>
                      FindIt
                      <span className='text-tag'>.</span>
                     </div>
                    <div className='text-sm gap-y-2'>
                       <p>Lost & Found, Found on Campus.</p>
                       <p>Campus Services · University Lost & Found</p> 
                    </div>
                  </div> 

                </div>
                

                <nav className='mt-5 flex items-center'>
                    <ul className='flex flex-wrap gap-x-6 gap-y-3 text-[16px]'>
                        <li className='hover:underline'><a href="#">Browse Items</a></li>
                        <li className='hover:underline'><a href="#">How It Works</a></li>
                        <li className='hover:underline'><Link to="/student">Student Dashboard</Link></li>
                        <li className='hover:underline'><a href="#">Staff Desk</a></li>
                    </ul>
                </nav>
            </footer>
        </div>
    )
}

export default Footer;