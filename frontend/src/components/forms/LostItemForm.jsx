import React from "react"
import { Link } from "react-router-dom"

const LostItemForm = () => {
    return (
        <main className="bg-paper border-b-[1.5px] border-ink">
            <section className="mx-auto w-full px-6 md:px-8 py-10 md:py-12">
                <div>
                    <p className="mb-3 font-mono text-sm text-forest font-semibold uppercase">Campus noticeboard / New report</p>
                    <h1 className="mb-3 font-sans font-bold text-5xl leading-[.98] tracking-[-.055em]">Report a lost item</h1>
                    <p className="mb-6 font-sans text-base text-muted max-w-2xl">Staff review submissions before they're published. Your contact details aren't posted on the noticeboard.</p>
                </div>

                <form action="" className="grid gap-4 max-w-3xl border-[1.5px] border-ink bg-white shadow-tag p-5 sm:p-7">
                    <div className="grid sm:grid-cols-2 gap-2">
                        <label htmlFor="" className="grid gap-2 text-sm font-bold font-sans"> 
                            Item name
                             <input type="text"
                                className="border-[1.5px] border-ink min-h-12 px-3 py-2" />
                        </label>
                       

                        <label htmlFor="" className="grid gap-2 text-sm font-bold font-sans">
                            Category
                                <select name="" id=""
                                    className="border-[1.5px] border-ink min-h-12 px-3 py-2"
                                >

                                </select>
                        </label>
                        
                    </div>

                    <div className="grid  gap-2">
                        <label htmlFor="" className="grid gap-2 text-sm font-bold font-sans">
                            Description
                            <textarea name="" id="" className="border-[1.5px] border-ink min-h-15 w-full px-3 py-2 row-4"></textarea>
                        </label>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2">
                        <label htmlFor="" className="grid gap-2 text-sm font-bold font-sans">
                            Last seen Location
                            <search className="border-[1.5px] border-ink min-h-12 px-3 py-2">Select a campus location</search>
                        </label>
                        
                        <label htmlFor="" className="grid gap-2 text-sm font-bold font-sans">
                            Date lost
                            <input type="date" name="" id="" className="border-[1.5px] border-ink min-h-12 px-3 py-2"/>
                        </label>
                    </div>

                    <label htmlFor="" className="grid gap-2 text-sm font-bold font-sans">
                        Photograph (Optional)
                        <input type="file" name="" id="" className="border-[1.5px] border-ink min-h-12 px-3 py-2"/>
                    </label>

                    <label htmlFor="" className="grid gap-2 text-sm font-bold font-sans">
                        Contact email
                        <input type="email" className="border-[1.5px] border-ink min-h-12 px-3 py-2"/>
                    </label>
                    
                    <button className="inline-flex min-h-12 px-4 py-2.5 items-center justify-center border-[1.5px] border-ink text-sm font-bold font-sans bg-tag cursor-pointer transition hover:-translate-y-0.5 hover:shadow-tag">Submit Report</button>

                </form>
            </section>
        </main>
    )
}

export default LostItemForm;