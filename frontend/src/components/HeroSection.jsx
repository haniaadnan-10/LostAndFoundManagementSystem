import React from "react";

const HeroSection = () => {
    return (
            <section className="border-b-[1.5px] border-ink bg-paper ">
                <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 py-10 sm:py-8 lg:py-12 grid items-center gap-10 lg:grid-col-[1.1fr_1fr]">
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
                        <div className="mt-9 flex w-full max-w-[780px] border-2 border-ink bg-white shadow-tag">
                            <div className="flex min-w-0 flex-1 items-center gap-3 px-4">
                                
                                <input type="text"
                                 name="" 
                                 id=""
                                 placeholder="Seach for keys, bags, ID Cards..."
                                 className="w-full min-w-0 bg-transparent py-5 text-sm outline-none" />
                            </div>
                            <button className="border-l-2 bg-highlight hover:bg-[#EABF35] px-5 font-bold hover:cursor-pointer sm:px-9">
                                Search
                            </button>
                        </div>

                        {/* buttons  */}
                        <div>
                            <button>Report Lost Item</button>
                            
                            <button>Report Found Item</button>
                        </div>
                    </div>
                    
                    
                    {/* right side  */}
                    <div></div>
                
                </div>

                
            </section> 
            

    )
}

export default HeroSection;