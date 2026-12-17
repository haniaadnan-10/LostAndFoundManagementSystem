
import React, { useState } from "react";
import Header from "../Header";
import Footer from "../Footer";

const LoginForm = () => {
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
      setMessage("Login successful!");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-paper px-4 py-10 font-sans text-ink sm:px-6 sm:py-12 md:px-10 md:py-15 lg:px-17">

        <div className="flex flex-col items-center justify-center">

          <div className="mb-8 w-full max-w-3xl text-center sm:mb-10">

            <h1 className="mb-3 text-xs font-bold tracking-[3px] text-forest sm:text-sm sm:tracking-[4px]">
              FindIt / Campus access
            </h1>

            <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-black sm:text-5xl md:text-6xl">
              Welcome Back
            </h1>

            <p className="text-base text-muted sm:text-lg md:text-xl">
              Use your university email and password to continue.
            </p>

          </div>

          <div className="w-full max-w-2xl">

            <form
              onSubmit={handleLogin}
              noValidate
              className="w-full border-2 border-ink bg-white px-5 py-7 text-left shadow-tag sm:px-8 sm:py-9 md:px-10"
            >

              <label htmlFor="university-email"
                className="mb-2 block text-sm font-bold text-ink sm:text-base">
                University email
              </label>

              <input
                id="university-email"
                type="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mb-6 w-full border-2 border-ink px-3 py-3 font-bold outline-none focus:border-forest sm:px-4 sm:py-4"
              />

              <label htmlFor="password"
                className="mb-2 block text-sm font-bold text-ink sm:text-base">
                Password
              </label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mb-6 w-full border-2 border-ink px-3 py-3 font-bold outline-none focus:border-forest sm:px-4 sm:py-4"
              />

              <button
                type="submit"
                className="mb-7 w-full border-2 border-ink bg-forest px-6 py-3 font-bold text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-tag"
              >
                Login
              </button>

             {message && (
  <p className={`mb-5 font-bold ${
    message === "Login successful!"
      ? "text-green-600"
      : "text-red-600"
  }`}>
    {message}
  </p>
)}

              <div className="flex flex-wrap gap-5 font-bold sm:gap-7">

                <a href="/register" className="underline hover:text-tag">
                  Register
                </a>

                <a href="/forgot-password" className="underline hover:text-tag">
                  Forgot password?
                </a>

              </div>

            </form>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default LoginForm;
