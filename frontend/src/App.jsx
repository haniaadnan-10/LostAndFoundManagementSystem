import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Browse from "./pages/Browse";
import Student from "./components/dashboard/Student";
import ReportLost from "./pages/ReportLost";
import LoginForm from "./components/forms/LoginForm";


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/student" element={<Student />} />
          <Route path="/report-lost" element={<ReportLost />} />
          <Route path="/login" element={<LoginForm />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;