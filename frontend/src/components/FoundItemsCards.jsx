import React from "react";
import {Check, MapPin, ArrowRight } from "lucide-react"
import headphones from "../assets/headphones.webp";


const FoundItemsCards = () => {
    return (
        <section className="border-b-[1.5px] border-ink bg-paper">
            <div className="mx-auto w-full max-w-[1440px] px-6 md:px-8 py-10 md:py-12">
                <div className="flex flex-wrap justify-between items-center">
                    <div>
                        <p className="mb-2 text-forest font-mono text-sm font-semibold leading-none">01 / THE NOTICEBOARD</p>
                        <h1 className="mt-2 text-4xl font-sans font-bold">Recently Found Items</h1>  
                    </div>
                    <button className="mt-2 bg-white font-sans font-bold text-sm border-[1.5px] border-ink cursor-pointer px-4 py-2.5 transition-all hover:translate-y-0.5 hover:shadow-tag">View all items </button>  
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-4 md:grid-cols-2">
                    <button className="border-[1.5px] border-ink bg-white shadow-tag cursor-pointer transition-all hover:translate-y-0.5 hover:shadow-paper">
                        <div className="">
                            <img
                                src={headphones}
                                alt="Headphones"
                                className="w-45 h-45 aspect-square object-cover"
                                />
                        </div>
                        <span className=" ">
                            <span className="inline-flex items-center bg-forest text-white text-xs uppercase font-semibold font-mono px-2 py-1 gap-2">
                                <Check size={14}/>Found
                            </span>
                        </span>
                        
                        <div className="b-t-[1.5px] border-ink px-4 py-3">
                            <div className="">
                                <span className="font-mono text-forest text-xs uppercase font-semibold">Electronics</span>
                                <h3 className="font-sans text-xl mt-1 font-bold leading-tight">Black wireless Headphones</h3>
                                <div className="text-muted text-sm font-sans flex items-center gap-2 mt-2"> 
                                    <span><MapPin size={14} /></span>
                                    <p>Main Library</p>
                                </div>
                                <div className="text-muted text-sm font-sans flex items-center justify-between mt-2 ">
                                    <span>
                                        Dec 10, 2026
                                    </span>
                                    <span><ArrowRight size={14} /></span>
                                </div>
                            </div>
                        </div>
                    </button>

                    <button className="border-[1.5px] border-ink bg-white shadow-tag cursor-pointer transition-all hover:translate-y-0.5 hover:shadow-paper">
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 md:grid-cols-2 ">
                            <img
                                src={headphones}
                                alt="Headphones"
                                className="w-45 h-45 aspect-square object-cover"
                                />
                        </div>
                        <span>Found</span>
                        <div>
                            <div>
                                Electronics
                                <h3>Black wireless Headphones</h3>
                                <div>
                                    <span></span>
                                    <p>Main Library</p>
                                </div>
                                <div>
                                    <span>
                                        16-dec-2026
                                    </span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        </section>
    )
}

export default FoundItemsCards