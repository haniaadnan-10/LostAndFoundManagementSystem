import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {Search} from "lucide-react";

const Browse = () => {

    const [activeFilter, setActiveFilter] = useState("All items");

    return (
        <>
          <Header />
          <main className="border-b-[1.5px] border-ink bg-paper">
            <section className="mx-auto mx-w-[1440px] px-6 md:px-8 py-10 md:py-12">

                <div className="">
                    <p className="mb-3 font-mono text-forest text-sm font-semibold uppercase">The campus noticeboard</p>
                    <h1 className=" font-sans text-5xl font-bold leading-[.98] tracking-[-.055em]">Lost something? Start here.</h1>
                    <p className="mt-3 max-w-2xl font-sans text-base text-muted ">Search campus listings, or filter by the details you remember.</p>
                </div>

                {/* search  */}
                <div className="mt-6 flex w-full max-w-[780px] border-2 border-ink bg-white shadow-tag">
                            <div className="flex min-w-0 flex-1 items-center gap-3 px-4">
                                <Search size={20} className="shrink-0 text-ink" />
                                <input type="text"
                                 name="" 
                                 id=""
                                 placeholder="Search for keys, bags, ID Cards..."
                                 className="w-full min-w-0 bg-transparent py-5 text-sm outline-none" />
                            </div>
                            <button className="border-l-2 bg-highlight hover:bg-[#EABF35] px-5 font-bold cursor-pointer sm:px-9">
                                Search
                            </button>
                </div>

                {/* buttons  */}
                <div className="mt-5 mb-5 flex gap-4">
                    <button className="px-4 py-2.5 inline-flex justify-center items-center min-h-11 border-[1.5px] border-ink bg-white font-sans text-sm font-bold cursor-pointer hover:bg-forest hover:text-white hover:shadow-tag transition-all hover:translate-y-0.5"
                    // aria-pressed={activeFilter === "All items"}
                    // onClick={() => setActiveFilter("All items")}
                    >
                        All items
                    </button>

                    <button className="px-4 py-2.5 inline-flex justify-center items-center min-h-11 border-[1.5px] border-ink bg-white font-sans text-sm font-bold cursor-pointer hover:bg-forest hover:text-white hover:shadow-tag transition-all hover:translate-y-0.5"
                    // aria-pressed={activeFilter === "Lost"}
                    // onClick={() => setActiveFilter("Lost")}
                    >
                        Lost</button>

                    <button className="px-4 py-2.5 inline-flex justify-center items-center min-h-11 border-[1.5px] border-ink bg-white font-sans text-sm font-bold cursor-pointer hover:bg-forest hover:text-white hover:shadow-tag transition-all hover:translate-y-0.5">
                        Found</button>
                </div>

                {/* filters  */}
                <div className="mb-5 grid gap-3 sm:grid-cols-3"> 
                    <label htmlFor=""
                    className="grid gap-1.5 text-sm font-bold"
                    >
                        Categories
                        <select name="" id="" className="border-[1.5px] border-ink bg-white min-h-12 px-3 py-2 text-base placeholder:text-muted">
                            <option value="">All Categories</option>
                            <option value="">Electronics</option>
                            <option value="">Sample 2</option>
                            <option value="">Sample 3</option>
                            <option value="">Sample 4</option>
                            <option value="">Sample 5</option>
                            <option value="">Sample 6</option>
                            <option value="">Sample 7</option>
                        </select>
                    </label>

                    <label htmlFor=""
                    className="grid gap-1.5 text-sm font-bold"
                    >
                        Location
                        <select name="" id="" className="border-[1.5px] border-ink bg-white min-h-12 px-3 py-2 text-base placeholder:text-muted">
                            <option value="">All Locations</option>
                            <option value="">Electronics</option>
                            <option value="">Sample 2</option>
                            <option value="">Sample 3</option>
                            <option value="">Sample 4</option>
                            <option value="">Sample 5</option>
                            <option value="">Sample 6</option>
                            <option value="">Sample 7</option>
                        </select>
                    </label>

                    <label htmlFor=""
                    className="grid gap-1.5 text-sm font-bold"
                    >
                        Date
                        <select name="" id="" className="border-[1.5px] border-ink bg-white min-h-12 px-3 py-2 text-base placeholder:text-muted">
                            <option value="">Any Date</option>
                            <option value="">Past 7 days</option>
                            <option value="">Past 30 days</option>
                            
                        </select>
                    </label>
                    
                </div>

                <div className="mb-5 flex justify-between items-center">
                    <p className="font-mono text-xs"> 5 listings</p>
                    <button className="font-sans font-bold  text-sm bg-white px-3 py-2 border-[1.5px] border-ink cursor-pointer hover:shadow-tag transition-all translate-y-0.5">Clear filters</button>
                </div>
            </section>
          </main>
          <Footer />
        </>
    )
}

export default Browse;