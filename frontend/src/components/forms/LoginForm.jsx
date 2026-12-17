import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";

import Header from "../Header";
import Footer from "../Footer";


const LoginForm = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "" || password === "") {
        setMessage("Please fill all fields");
    }
    else if (!email.endsWith("@university.edu")) {
        setMessage("Please enter a valid university email");
    }
    else {
        // Temporary login state for frontend testing
        sessionStorage.setItem("isLoggedIn", "true");

        const destination = location.state?.from?.pathname || "/";

        navigate(destination, { replace: true });
    }
  };

  return (
    <>
      <Header />
      <main className="bg-paper border-b-[1.5px] border-ink">
        <section className="mx-auto w-full max-w-[1328px] px-6 md:px-8 py-10 md:py-12">
          <div className="mx-auto max-w-lg">
            <div className="mb-8 ">
            <p className="font-mono font-semibold text-xs text-forest mb-3 uppercase">FindIt / Campus access</p>

            <h1 className="mb-3 text-3xl font-sans font-extrabold tracking-tight sm:text-5xl">
              Welcome Back.
            </h1>

            <p className="text-base text-muted max-w-2xl">
              Use your university email and password to continue.
            </p>
          </div>

          {/* form  */}
            <form
              onSubmit={handleLogin}
              noValidate
              className="border-[1.5px] border-ink bg-white p-6 grid gap-4 shadow-tag"
            >

              <label htmlFor="university-email"
                className="grid gap-1.5 text-sm font-bold font-sans">
                University email
              </label>

              <input
                id="university-email"
                type="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="min-h-12 w-full border-[1.5px] border-ink px-3 py-2 text-base placeholder:text-muted outline-none"
              />

              <label htmlFor="password"
                className="grid gap-1.5 text-sm font-bold font-sans">
                Password
              </label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="min-h-12 w-full border-[1.5px] border-ink px-3 py-2 text-base placeholder:text-muted outline-none"
              />

              <button
                type="submit"
                className="mb-2 w-full inline-flex justify-center items-center border-[1.5px] border-ink bg-forest px-4 py-2.5 font-bold text-sm font-sans cursor-pointer text-white transition-all hover:-translate-y-0.5 hover:shadow-tag"
                
              >
                Login
              </button>

              {message && (
                <p className={`mb-5 font-bold ${message === "Login successful!"
                  ? "text-green-600"
                  : "text-red-600"
                  }`}>
                  {message}
                </p>
              )}

              <div className="flex flex-wrap gap-5 font-bold sm:gap-7">

                <a href="/register" className="underline hover:text-tag font-sans">
                  Register
                </a>

                <a href="/forgot-password" className="underline hover:text-tag font-sans">
                  Forgot password?
                </a>

              </div>

            </form>
          </div>
        </section>
      </main>



      <Footer />
    </>
  );
};

export default LoginForm;
