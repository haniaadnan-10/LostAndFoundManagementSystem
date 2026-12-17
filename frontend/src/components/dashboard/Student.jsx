import React from "react"
import {Link} from "react-router-dom"
import Header from "../Header"
import Footer from "../Footer"

const Student = () => {
    return (
        <>
        <Header />
            <main className="bg-paper border-b-[1.5px] border-ink">
                <section className="px-6 md:px-8 py-10 md:py-12 mx-auto mx-w-[1440px] ">
                    <div className="mb-5 ">
                        <p className="text-forest font-mono text-sm uppercase font-semibold mb-3 tracking-[.11em]">Student dashboard</p>
                        <h1 className="font-sans text-5xl font-bold mb-3">Welcome, hania.</h1>
                        <p className="text-base text-muted">Track your reports and claims. Signed in as hania@maju.edu.</p>
                    </div>

                    <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
                        <div className="bg-white p-4 border-[1.5px] border-ink shadow-tag">
                            <p className="text-sm font-bold font-sans">Lost Reports</p>
                            <strong className="font-display text-4xl ">0</strong>
                        </div>

                        <div className="bg-white p-4 border-[1.5px] border-ink shadow-tag">
                            <p className="text-sm font-bold font-sans">Lost Reports</p>
                            <strong className="font-display text-4xl ">0</strong>
                        </div>

                        <div className="bg-white p-4 border-[1.5px] border-ink shadow-tag">
                            <p className="text-sm font-bold font-sans">Lost Reports</p>
                            <strong className="font-display text-4xl ">0</strong>
                        </div>

                        <div className="bg-white p-4 border-[1.5px] border-ink shadow-tag">
                            <p className="text-sm font-bold font-sans">Lost Reports</p>
                            <strong className="font-display text-4xl ">0</strong>
                        </div>
                    </div>

                    <div className="mb-5 flex flex-wrap gap-3">
                        <button className="px-4 py-2 font-sans bg-white border-[1.5px] border-ink font-bold text-sm cursor-pointer transition hover:shadow-tag hover:translate-y-0.5">My Lost Reports</button>

                        <button className="px-4 py-2 font-sans bg-white border-[1.5px] border-ink font-bold text-sm cursor-pointer transition hover:shadow-tag hover:translate-y-0.5">My Found Reports</button>

                        <button className="px-4 py-2 font-sans bg-white border-[1.5px] border-ink font-bold text-sm cursor-pointer transition hover:shadow-tag hover:translate-y-0.5">My Claim Requests</button>
                    </div>
                </section>
            </main>
        </>
    )
}

export default Student