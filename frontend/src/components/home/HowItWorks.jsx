import React from "react";
import {StickyNote, Search, ShieldCheck, MapPin, Clock5} from "lucide-react"

const HowItWorks = () => {
    return (
        <section className="border-b-[1.5px] border-ink bg-[#F1EADC]">
                    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-10 md:py-12">

                        <div>
                            <h2 className="mb-1 text-forest font-mono font-bold text-sm">02 / FROM LOST TO FOUND</h2>
                            <h1 className="mb-6 text-4xl font-sans font-bold">How It Works</h1>
                        </div>

                        <div>
                            <div className="grid gap-4 md:grid-cols-3">
                                <article className="p-5 border-[1.5px] border-ink bg-white shadow-tag">
                                    <div className="flex justify-between mb-3 items-center">
                                        <span className="bg-highlight border-[1.5px] border-ink p-2"><StickyNote/></span>
                                        <span className="font-mono text-muted font-semibold text-sm">STEP 01</span>
                                    </div>
                                    <h1 className="font-sans font-bold text-xl">Report an item</h1>
                                    <p className="mt-1 font-sans text-muted ">Tell us what's missing or what you picked up. Campus staff review reports before they appear.</p>
                                </article>

                                <article className="p-5 border-[1.5px] border-ink bg-white shadow-tag">
                                     <div className="flex justify-between mb-3 items-center">
                                        <span className="bg-highlight border-[1.5px] border-ink p-2"><Search /></span>
                                        <span className="font-mono text-muted font-semibold text-sm">STEP 02</span>
                                    </div>
                                    <h1 className="font-sans font-bold text-xl">Find a match</h1>
                                    <p className="mt-1 font-sans text-muted">Browse the noticeboard, or use filters to narrow by category, location, and date.</p>
                                </article>

                                <article className="p-5 border-[1.5px] border-ink bg-white shadow-tag">
                                     <div className="flex justify-between mb-3 items-center">
                                        <span className="bg-highlight border-[1.5px] border-ink p-2"><ShieldCheck /></span>
                                        <span className="font-mono text-muted font-semibold text-sm">STEP 03</span>
                                    </div>
                                    <h1 className="font-sans font-bold text-xl">Verify and collect</h1>
                                    <p className="mt-1 font-sans text-muted">Send a claim with details only the owner would know, then collect the item once approved.</p>
                                </article>
                                
                            </div>
                        </div>
                    </div>
                </section>
    )
}

export default HowItWorks