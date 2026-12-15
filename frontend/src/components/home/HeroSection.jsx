import React from "react";
import {Plus, Tag, Search} from "lucide-react"
import findit_hero from "../../assets/findit_hero.svg";

const HeroSection = () => {
    return (
            <section className="border-b-[1.5px] border-ink bg-paper ">
                <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 py-10 sm:py-8 lg:py-12 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
                    {/* left side  */}
                    <div>
                        <div className="inline-flex items-center gap-3 border border-ink bg-white px-3 py-2 font-mono text-sm font-bold tracking-[0.15em]">
                            <span className="h-3 w-3 bg-tag"></span>
                                THE CAMPUS LOST & FOUND
                        </div>
                        <h1 className="mt-8 font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-ink sm:text-6xl ">Lost something 
                            <br />on campus?
                            <br />
                            <span className="text-forest">Let's find it.</span>
                        </h1>
                        <p className="mt-6 max-w-[680px] leading-relaxed text-lg text-muted text-wrap sm:text-xl">From misplaced keys to forgotten backpacks, FindIt helps get lost belongings back to their people.</p>

                        {/* search bar  */}
                        <div className="mt-6 flex w-full max-w-[780px] border-2 border-ink bg-white shadow-tag">
                            <div className="flex min-w-0 flex-1 items-center gap-3 px-4">
                                <Search size={20} className="shrink-0 text-ink" />
                                <input type="text"
                                 name="" 
                                 id=""
                                 placeholder="Search for keys, bags, ID Cards..."
                                 className="w-full min-w-0 bg-transparent py-5 text-sm outline-none" />
                            </div>
                            <button className="border-l-2 bg-highlight hover:bg-[#EABF35] px-5 font-bold hover:cursor-pointer sm:px-9">
                                Search
                            </button>
                        </div>

                        {/* buttons  */}
                        <div className="mt-7 flex flex-wrap gap-3">
                            
                            <button className="flex items-center gap-2 px-5 py-3 text-sm font-bold font-sans border-2 border-ink bg-tag text-ink transition hover:translate-y-0.5 hover:cursor-pointer hover:shadow-tag">
                                <Plus size={18} />
                                Report Lost Item</button>
                            
                            <button className="flex items-center gap-2 px-5 py-3 text-sm text-white font-bold font-sans border-2 border-ink bg-forest transition hover:translate-y-0.5 hover:cursor-pointer hover:shadow-tag">
                                <Tag size={18} />
                                Report Found Item</button>
                        </div>
                    </div>
                    
                    
                    {/* right side  */}
                    <div className="w-full flex justify-center lg:justify-end">
                        <img src={findit_hero} alt="Campus lost and found tags" 
                        className="w-full h-auto max-w-none md:h-[400px] lg:h-auto lg:max-w-[560px] object-contain" />
                    </div>
                
                </div>

                
            </section> 
            

    )
}

export default HeroSection;