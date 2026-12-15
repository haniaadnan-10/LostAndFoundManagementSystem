import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import FoundItemsCards from "../components/FoundItemsCards";
import Footer from "../components/Footer";
import {StickyNote, Search, ShieldCheck, MapPin, Clock5} from "lucide-react"

const Home = () => {
    return (
        <div>
            <Header />
            <HeroSection />
            <FoundItemsCards />
            {/* thats how it works  */}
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
            {/* campus at a glance */}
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
            <Footer />
        </div>
    )
}

export default Home