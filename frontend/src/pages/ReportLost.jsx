import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const ReportLost =()=>{
    return(
        <>
        <Header />
        <div className="min-h-[325px] px-4 md:px-10 lg:px-17 py-10 md:py-15 bg-paper font-sans text-ink">
           <p className= "mb-3 text-sm text-forest tracking-[4px] font-bold">Campus Access</p>
           <h1 className="mb-3 text-4xl font-extrabold text-black tracking-tight md:text-5xl lg:text-6xl">Sign In to Continue</h1>
           <p className="mb-9 text-md text-muted md:text-md">Sign in with your campus email to submit and track reports or claims.</p>
           <button className=" border-2 border-ink bg-forest px-4 py-2 text-white font-bold md:text-base hover:shadow-tag hover:transition-all hover:transalate-y-1 ">Login</button>
        </div>
        <Footer />
        </>
    )
}
export default ReportLost;