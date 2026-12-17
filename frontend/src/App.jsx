import React from "react";
import {BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Browse from "./pages/Browse";
import Student from "./components/dashboard/Student";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/browse" element={<Browse />} />
          <Route path="/student" element={<Student />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
