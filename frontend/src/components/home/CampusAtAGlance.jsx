import React from "react"
import {StickyNote, Search, ShieldCheck, MapPin, Clock5} from "lucide-react"

const CampusAtAGlance = () => {
    return (
        <section className="border-b-[1.5px] border-ink bg-paper">
                    <div className="mx-auto w-full grid justify-center items-center gap-6 md:grid-cols-2 px-6 md:px-8 py-10 md:py-12">

                        <div>
                            <div>
                                <h2 className="text-forest font-mono text-sm font-semibold">03 / CAMPUS AT A GLANCE</h2>
                                <h1 className="font-sans font-bold text-3xl mb-3">The noticeboard in numbers</h1>
                            </div>
                            <div className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
                                <div className="bg-highlight border-[1.5px] border-ink shadow-tag p-4 shadow-paper">
                                    <p className="font-sans font-bold text-sm">Found Listing</p>
                                    <strong className="font-display text-4xl">4</strong>
                                </div>

                                <div className="bg-white border-[1.5px] border-ink shadow-tag p-4 shadow-paper">
                                    <p className="font-sans font-bold text-sm">Lost listings</p>
                                    <strong className="font-display text-4xl">1</strong>
                                </div>

                                <div className="bg-white border-[1.5px] border-ink shadow-tag p-4 shadow-paper">
                                    <p className="font-sans font-bold text-sm">Returned</p>
                                    <strong className="font-display text-4xl">0</strong>
                                </div>

                                <div className="bg-white border-[1.5px] border-ink shadow-tag p-4 shadow-paper">
                                    <p className="font-sans font-bold text-sm">Locations</p>
                                    <strong className="font-display text-4xl">4</strong>
                                </div>
 
                            </div>
                        </div>

                        {/* green box on the right side  */}
                        <div className="p-6 border-[1.5px] border-ink bg-forest shadow-tag text-white">
                            <p className="font-mono text-sm font-semibold uppercase">Collection point</p>
                            <h3 className="mt-3 text-3xl font-sans font-semibold">Student Facilitation Center</h3>
                            <p className="mt-3 flex items-center gap-3 font-sans"><MapPin size={18} />Ground floor, Block C</p>
                            <p className="mt-3 flex items-center gap-3 font-sans"><Clock5 size={18}/>Monday-Friday, 9 am-5 pm</p>
                            <p className="mt-3 font-sans">Bring your campus ID and approved claim reference.</p>

                        </div>
                    </div>
                </section>
    )
}

export default CampusAtAGlance